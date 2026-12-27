import { readFileSync } from 'node:fs';
import { join, posix } from 'node:path';
import { description, sdks, type Description, type Lifecycle, type Operation, type Resource } from '@/lib/api/describe';
import { changeSentence, localName, releasesNewestFirst } from '@/lib/api/changelog';
import { apiMarkdownUrl, kebab, refUrl, resourceUrl, sdkList, typeRef } from '@/lib/api/reference';
import { source } from '@/lib/source';
import { guideMarkdown, httpGuideMarkdown } from '@/lib/sdk/markdown';
import { HTTP_REFERENCE_URL, packageLabel, sdkReferenceUrl, sdkUrl, HTTP_URL } from '@/lib/sdk/reference';

/**
 * Every docs page is also Markdown at the same path with `.md` on the end:
 * `/docs/cypher/algorithms` and `/docs/cypher/algorithms.md`. The App Router
 * cannot serve that from `app/docs`, because the HTML pages are already an
 * optional catch-all there and a required catch-all may not sit beside it.
 * `app/markdown` renders the document; in dev a rewrite exposes it at the
 * page path, and the static export copies the file into place after the build.
 */

export type DocsPage = ReturnType<typeof source.getPages>[number];

/**
 * The static-export slug for a page. A trailing `page` segment keeps a
 * folder index (`/docs/api`) from being written as a file where its
 * children (`/docs/api/get-graph`) need a directory.
 */
export function markdownParam(page: DocsPage): { slug: string[] } {
  return { slug: [...page.slugs, 'page'] };
}

/**
 * Every page, plus the earlier SDK address `/docs/sdk/<language>/guide.md`.
 * A link shared before the page path took over still resolves.
 */
export function markdownParams(): { slug: string[] }[] {
  const params = source.getPages().map(markdownParam);
  for (const page of source.getPages()) {
    if (page.type === 'sdk' && page.data.sdk.kind !== 'overview') params.push({ slug: [...page.slugs, 'guide', 'page'] });
  }
  return params;
}

export function pageForMarkdownSlug(slug: string[] | undefined): DocsPage | undefined {
  let parts = slug ?? [];
  if (parts.at(-1) !== 'page') return undefined;
  parts = parts.slice(0, -1);
  if (parts.length === 0) return source.getPages().find((page) => page.slugs.length === 0);
  // `/docs/sdk/rust/guide.md` is the previous URL of `/docs/sdk/rust.md`.
  if (parts[0] === 'sdk' && parts.at(-1) === 'guide') return source.getPage(parts.slice(0, -1));
  return source.getPage(parts);
}

/** `/docs/cypher/algorithms/` and `/docs/api/get-graph/#request` -> the `.md` twin. */
export function pageMarkdownUrl(url: string): string {
  const cut = url.search(/[?#]/);
  const path = cut === -1 ? url : url.slice(0, cut);
  const suffix = cut === -1 ? '' : url.slice(cut);
  const bare = path.length > 1 ? path.replace(/\/+$/, '') : path;
  const leaf = bare.split('/').pop() ?? '';
  if (/\.[a-z0-9]+$/i.test(leaf)) return url;
  return `${bare}.md${suffix}`;
}

export const MARKDOWN_HEADERS = { 'Content-Type': 'text/markdown; charset=utf-8' };

function splitHref(href: string): { path: string; suffix: string } {
  const cut = href.search(/[?#]/);
  return cut === -1 ? { path: href, suffix: '' } : { path: href.slice(0, cut), suffix: href.slice(cut) };
}

/** A link to an HTML docs page, pointed at that page's Markdown. */
function siteHref(href: string): string {
  const { path, suffix } = splitHref(href);
  if (!path.startsWith('/docs')) return href;
  return pageMarkdownUrl(path) + suffix;
}

/**
 * Crucible's Markdown links to its own files (`../shapes/GraphId.md`). From
 * the page's path those relatives point nowhere, so resolve them and send
 * each one to the page it documents, or to the file itself when that shape
 * has no page.
 */
function crucibleHref(fromDir: string, href: string): string {
  const { path, suffix } = splitHref(href);
  if (!path || path.startsWith('#') || /^[a-z][a-z0-9+.-]*:/i.test(path)) return href;
  if (path.startsWith('/')) return siteHref(href);
  const resolved = posix.normalize(posix.join(fromDir, path));
  const operation = resolved.match(/^operations\/API_([A-Za-z0-9]+)\.md$/);
  if (operation) return `/docs/api/${kebab(operation[1])}.md${suffix}`;
  if (resolved === 'index.md') return `/docs/api.md${suffix}`;
  const shape = resolved.match(/^shapes\/([A-Za-z0-9]+)\.md$/);
  if (shape) {
    const named = Object.values(description().shapes).find((candidate) => candidate.name === shape[1]);
    if (named && pageForShape(named.name)) return `/docs/api/types/${kebab(named.name)}.md${suffix}`;
    return `/docs/api/src/shapes/${shape[1]}.md${suffix}`;
  }
  return href;
}

let shapePages: Set<string> | undefined;
function pageForShape(name: string): boolean {
  shapePages ??= new Set(
    source.getPages().filter((page) => page.url.startsWith('/docs/api/types/')).map((page) => page.url),
  );
  return shapePages.has(`/docs/api/types/${kebab(name)}`);
}

/** Rewrite link targets, leaving fenced code alone. */
function rewriteHrefs(markdown: string, map: (href: string) => string): string {
  let fenced = false;
  return markdown
    .split('\n')
    .map((line) => {
      if (/^\s*(```|~~~)/.test(line)) {
        fenced = !fenced;
        return line;
      }
      if (fenced) return line;
      return line
        .replace(/\]\(([^)\s]+)\)/g, (_, href: string) => `](${map(href)})`)
        .replace(/href="([^"]+)"/g, (_, href: string) => `href="${map(href)}"`);
    })
    .join('\n');
}

function callouts(markdown: string): string {
  return markdown.replace(/<Callout(?:\s+title="([^"]*)")?\s*>([\s\S]*?)<\/Callout>/g, (_, title: string | undefined, inner: string) => {
    const quoted = inner
      .trim()
      .split('\n')
      .map((line) => `> ${line.trim()}`)
      .join('\n');
    return title ? `> **${title}**\n>\n${quoted}` : quoted;
  });
}

/**
 * Convert `<Tabs>` / `<Tab value="...">` MDX blocks into plain Markdown headings.
 * Fumadocs's processed Markdown indents each `<Tab>` body by one level, so strip
 * that shared leading indent (otherwise fenced code turns into an indented block).
 */
function tabs(markdown: string): string {
  const out: string[] = [];
  let fence: { char: string; len: number } | null = null;
  let inTab = false;
  let tabLines: string[] = [];

  const flushTab = () => {
    let minIndent = Infinity;
    for (const line of tabLines) {
      if (!line.trim()) continue;
      const match = line.match(/^ */);
      if (match) minIndent = Math.min(minIndent, match[0].length);
    }
    const strip = Number.isFinite(minIndent) ? minIndent : 0;
    for (const line of tabLines) {
      out.push(line.slice(Math.min(strip, line.length)));
    }
    tabLines = [];
  };

  for (const line of markdown.split('\n')) {
    const trimmed = line.trim();
    if (!fence) {
      if (/^<Tabs(?:\s[^>]*)?>$/.test(trimmed) || trimmed === '</Tabs>') {
        continue;
      }
      const tabOpen = trimmed.match(/^<Tab\s+value=(?:"([^"]*)"|'([^']*)')\s*>$/);
      if (tabOpen) {
        inTab = true;
        tabLines = [];
        out.push(`### ${tabOpen[1] ?? tabOpen[2]}`, '');
        continue;
      }
      if (trimmed === '</Tab>' && inTab) {
        flushTab();
        inTab = false;
        continue;
      }
    }

    const fenceMatch = line.match(/^\s*(`{3,}|~{3,})(.*)$/);
    if (fenceMatch) {
      const [, marker, rest] = fenceMatch;
      if (!fence) {
        if (marker[0] !== '`' || !rest.includes('`')) {
          fence = { char: marker[0], len: marker.length };
        }
      } else if (marker[0] === fence.char && marker.length >= fence.len && rest.trim() === '') {
        fence = null;
      }
    }

    if (inTab) tabLines.push(line);
    else out.push(line);
  }
  if (inTab) flushTab();
  // Collapse consecutive blank lines only outside fenced code blocks so
  // significant blank lines inside code samples stay intact.
  const collapsed: string[] = [];
  let blankRun = 0;
  let collapseFence: { char: string; len: number } | null = null;
  for (const line of out) {
    const fenceMatch = line.match(/^\s*(`{3,}|~{3,})(.*)$/);
    if (fenceMatch) {
      const [, marker, rest] = fenceMatch;
      if (!collapseFence) {
        if (marker[0] !== '`' || !rest.includes('`')) {
          collapseFence = { char: marker[0], len: marker.length };
        }
      } else if (marker[0] === collapseFence.char && marker.length >= collapseFence.len && rest.trim() === '') {
        collapseFence = null;
      }
      blankRun = 0;
      collapsed.push(line);
      continue;
    }
    if (collapseFence) {
      blankRun = 0;
      collapsed.push(line);
      continue;
    }
    if (line === '') {
      blankRun++;
      if (blankRun > 1) continue;
    } else {
      blankRun = 0;
    }
    collapsed.push(line);
  }
  return collapsed.join('\n');
}

function readCrucible(urlPath: string): { fromDir: string; markdown: string } {
  const rel = urlPath.replace(/^\/docs\/api\/src\//, '');
  // The name is chosen per page. Ignore it for tracing so the build does not
  // treat every file under the project as a dependency of this read.
  const file = join(/* turbopackIgnore: true */ process.cwd(), 'public', 'docs', 'api', 'src', ...rel.split('/'));
  return { fromDir: posix.dirname(rel), markdown: readFileSync(file, 'utf8') };
}

const modelRefs = new WeakMap<Description, Map<string, string>>();

/** `[CreateImport]` in model prose, pointed at the page it names. */
function linkModelRefs(d: Description, markdown: string): string {
  let targets = modelRefs.get(d);
  if (!targets) {
    targets = new Map();
    for (const shape of Object.values(d.shapes)) {
      if (pageForShape(shape.name)) targets.set(shape.name, `/docs/api/types/${kebab(shape.name)}.md`);
    }
    for (const resource of Object.values(d.resources)) targets.set(resource.name, pageMarkdownUrl(resourceUrl(resource)));
    for (const op of Object.values(d.operations)) targets.set(op.name, pageMarkdownUrl(`/docs/api/${kebab(op.name)}/`));
    modelRefs.set(d, targets);
  }
  const known = targets;
  let fenced = false;
  return markdown
    .split('\n')
    .map((line) => {
      if (/^\s*(```|~~~)/.test(line)) {
        fenced = !fenced;
        return line;
      }
      if (fenced) return line;
      return line.replace(/\[([A-Za-z_][\w.]*)\](?![(\[:])/g, (full, name: string) => {
        const url = known.get(name);
        return url ? `[${name}](${url})` : full;
      });
    })
    .join('\n');
}

function prose(d: Description, doc: { markdown: string; text: string }): string {
  const body = (doc.markdown || doc.text).trim();
  return body ? linkModelRefs(d, body) : '';
}

const LIFECYCLE: (keyof Lifecycle)[] = ['create', 'put', 'read', 'update', 'delete', 'list'];

function operationLine(op: Operation, note?: string): string {
  const summary = [note, op.summary].filter(Boolean).join('. ');
  return `- [${op.name}](${pageMarkdownUrl(`/docs/api/${kebab(op.name)}`)}) — \`${op.method} ${op.uri}\`${summary ? `. ${summary}` : ''}`;
}

function fieldList(d: Description, entries: Record<string, string>): string {
  return Object.entries(entries)
    .map(([name, target]) => {
      const ref = typeRef(d, target);
      const type = ref.href ? `[${ref.label}](${pageMarkdownUrl(ref.href)})` : ref.label;
      return `- \`${name}\` — ${type}`;
    })
    .join('\n');
}

function resourceMarkdown(d: Description, resource: Resource, title: string): string {
  const parents = Object.values(d.resources).filter((candidate) => candidate.resources.includes(resource.id));
  const lifecycle = LIFECYCLE.flatMap((slot) => {
    const op = resource.lifecycle[slot] ? d.operations[resource.lifecycle[slot]!] : undefined;
    return op ? [{ slot, op }] : [];
  });
  const taken = new Set(lifecycle.map((entry) => entry.op.id));
  const others = resource.operations
    .map((id) => d.operations[id])
    .filter((op): op is Operation => !!op && !taken.has(op.id))
    .sort((a, b) => a.name.localeCompare(b.name));
  const children = resource.resources.map((id) => d.resources[id]).filter(Boolean);
  const body = prose(d, resource.documentation);
  const lines = [`# ${title}`];
  if (!body && resource.summary) lines.push('', resource.summary);
  if (parents.length) {
    lines.push('', parents.map((parent) => `In [${parent.name}](${pageMarkdownUrl(resourceUrl(parent))}).`).join(' '));
  }
  if (body) lines.push('', body);
  if (Object.keys(resource.identifiers).length) lines.push('', '## Identifiers', '', fieldList(d, resource.identifiers));
  if (Object.keys(resource.properties).length) lines.push('', '## Properties', '', fieldList(d, resource.properties));
  if (lifecycle.length) lines.push('', '## Lifecycle', '', ...lifecycle.map(({ slot, op }) => operationLine(op, slot)));
  if (others.length) lines.push('', '## Other operations', '', ...others.map((op) => operationLine(op)));
  if (children.length) {
    lines.push(
      '',
      '## Resources inside',
      '',
      ...children.map((child) => `- [${child.name}](${pageMarkdownUrl(resourceUrl(child))})${child.summary ? ` — ${child.summary}` : ''}`),
    );
  }
  return `${lines.join('\n')}\n`;
}

function changelogMarkdown(d: Description): string {
  const carrier = d.versions?.carrier.name ?? 'Crucible-Version';
  const lines = [
    '# Changelog',
    '',
    `A client names the release it was written against in the \`${carrier}\` header, and the API answers it as that release until the release's sunset. Each change below says what a client of the release before it sees instead. Subscribe to [the RSS feed](/docs/api/changelog.xml) to hear of a release when it ships.`,
  ];
  for (const release of releasesNewestFirst(d)) {
    lines.push('', `## ${release.name}`, '');
    const facts = [
      release.current ? 'Current' : '',
      release.from ? `From ${release.from}` : 'Oldest supported',
      release.sunset ? `Sunsets after ${release.sunset}` : '',
    ].filter(Boolean);
    if (facts.length) lines.push(facts.join('. ') + '.');
    const about = prose(d, release.documentation);
    if (about) lines.push('', about);
    if (release.sunset) {
      const sunset = prose(d, release.sunsetDocumentation);
      if (sunset) lines.push('', sunset);
    }
    if (release.changes.length) {
      lines.push('');
      for (const change of release.changes) {
        const subject = change.subjects[0];
        const href = subject ? refUrl(d, subject) : undefined;
        const name = subject ? `\`${localName(subject)}\`` : '';
        const linked = href ? `[${name}](${pageMarkdownUrl(href)})` : name;
        lines.push(`- ${[linked, changeSentence(change)].filter(Boolean).join(' ')}`);
        const detail = prose(d, change.documentation);
        if (detail) lines.push('', detail, '');
      }
    } else if (!release.from) {
      lines.push('', 'The first release this API supports: everything in the reference is in it.');
    }
    if (release.retired.length) {
      lines.push('', `Retired with this release: ${release.retired.map((id) => `\`${localName(id)}\``).join(', ')}.`);
    }
  }
  return `${lines.join('\n').replace(/\n{3,}/g, '\n\n').trim()}\n`;
}

function sdkOverviewMarkdown(d: Description): string {
  const lines = [
    '# SDKs',
    '',
    `Ways to call the ${d.service.title} API: an SDK in your language, or HTTP.`,
    '',
    `Start here to set up a way of calling the API: over HTTP from anything that can send a request, or with an SDK in your language. Each page says how to authenticate, make a first call, how values are typed, and how pages, errors and retries work. The SDKs are generated from the same model as the [API reference](/docs/api.md) and released with it. What each operation does is the same whichever you use, so every operation has one page there, with its example in each SDK and over HTTP.`,
    '',
    `- [HTTP](${pageMarkdownUrl(HTTP_URL)}) — No SDK needed: any language that can send a request.`,
    ...sdkList(sdks()).map((sdk) => `- [${sdk.guide.language}](${pageMarkdownUrl(sdkUrl(sdk))}) — ${packageLabel(sdk)}`),
  ];
  return `${lines.join('\n')}\n`;
}

function withReference(markdown: string, href: string, sentence: string): string {
  return `${markdown.trim()}\n\n## Every operation\n\n${sentence}\n\n[API reference](${pageMarkdownUrl(href)})\n`;
}

function guideDocument(page: DocsPage): Promise<string> {
  const data = page.data as DocsPage['data'] & {
    getText?: (type: 'raw' | 'processed') => Promise<string>;
  };
  const title = data.title;
  const description = data.description;
  return (async () => {
    let body = '';
    if (data.getText) {
      try {
        body = await data.getText('processed');
      } catch {
        body = (await data.getText('raw')).replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');
      }
    }
    body = tabs(callouts(rewriteHrefs(body.trim(), siteHref))).trim();
    const intro = description ? `${description}\n\n` : '';
    return `# ${title}\n\n${intro}${body}\n`;
  })();
}

/** The Markdown for one docs page, with Unix newlines so a fetch matches a source file. */
export async function renderPageMarkdown(page: DocsPage): Promise<string> {
  return (await renderPageBody(page)).replace(/\r\n/g, '\n');
}

async function renderPageBody(page: DocsPage): Promise<string> {
  if (page.type === 'api') {
    const d = description();
    const crucible = apiMarkdownUrl(page.data.api, d);
    if (crucible) {
      const { fromDir, markdown } = readCrucible(crucible);
      return rewriteHrefs(markdown, (href) => crucibleHref(fromDir, href));
    }
    if (page.data.api.kind === 'resource') return resourceMarkdown(d, d.resources[page.data.api.id], page.data.title);
    return changelogMarkdown(d);
  }

  if (page.type === 'sdk') {
    const d = description();
    const ref = page.data.sdk;
    if (ref.kind === 'overview') return sdkOverviewMarkdown(d);
    if (ref.kind === 'http') {
      return withReference(
        httpGuideMarkdown(d, sdks().http.guide),
        HTTP_REFERENCE_URL,
        'Each operation has one page in the API reference: its request, its response and its errors, with a command that sends it and the JSON it sends.',
      );
    }
    const sdk = sdks().sdks[ref.sdk];
    return withReference(
      guideMarkdown(d, sdk),
      sdkReferenceUrl(sdk),
      `What each operation does is the same in every SDK, so the operations are documented once, in the API reference: the request, the response and the errors, with a complete ${sdk.guide.language} program on each page.`,
    );
  }

  return guideDocument(page);
}
