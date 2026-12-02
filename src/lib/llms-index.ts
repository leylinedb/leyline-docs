import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { description } from '@/lib/api/describe';
import { kebab } from '@/lib/api/reference';
import { pageMarkdownUrl } from '@/lib/page-markdown';
import { source } from '@/lib/source';

/**
 * Two indexes, matching the llms.txt rule that a file covers the pages under
 * its path and the most specific file wins. `/docs/llms.txt` names the guides
 * and the SDKs and points at the API index. `/docs/api/llms.txt` is Crucible's
 * index with each link aimed at the page's Markdown, or at `src/` when a type
 * has no page.
 */

export const DOCS_LLMS = '/docs/llms.txt';
export const API_LLMS = '/docs/api/llms.txt';

export const LLMS_HEADERS = { 'Content-Type': 'text/plain; charset=utf-8' };

/** The index that covers this page. API pages have their own. */
export function llmsIndexFor(pageUrl: string): string {
  const path = pageUrl.replace(/\/+$/, '');
  return path === '/docs/api' || path.startsWith('/docs/api/') ? API_LLMS : DOCS_LLMS;
}

type TreeNode = {
  type?: string;
  url?: string;
  index?: { url?: string };
  children?: TreeNode[];
};

function urlsIn(node: TreeNode): string[] {
  if (node.type === 'page' && node.url) return [node.url];
  return [...(node.index?.url ? [node.index.url] : []), ...(node.children ?? []).flatMap(urlsIn)];
}

function link(title: string, url: string, note?: string): string {
  const clean = note?.replace(/\s+/g, ' ').trim();
  return `- [${title}](${url})${clean ? `: ${clean}` : ''}`;
}

/** The documentation index: guides, SDKs, and where the API index lives. */
export function docsLlmsTxt(): string {
  const pages = new Map(source.getPages().map((page) => [page.url, page]));
  const ordered = urlsIn(source.getPageTree() as TreeNode).flatMap((url) => {
    const page = pages.get(url);
    return page ? [page] : [];
  });
  const guides = ordered.filter((page) => page.type !== 'api' && page.type !== 'sdk');
  const sdks = ordered.filter((page) => page.type === 'sdk');
  const sections = [
    guides.length ? ['## Guides', '', ...guides.map((page) => link(page.data.title, pageMarkdownUrl(page.url), page.data.description))].join('\n') : '',
    sdks.length ? ['## SDKs', '', ...sdks.map((page) => link(page.data.title, pageMarkdownUrl(page.url), page.data.description))].join('\n') : '',
    ['## API reference', '', link('API reference', API_LLMS, 'Every operation and type. The file is the index for /docs/api/.')].join('\n'),
  ].filter(Boolean);
  return [
    '# Leyline',
    '',
    `> ${description().service.summary}`,
    '',
    'Each link is the Markdown for that page. The API reference is indexed on its own, because it lists every operation and type.',
    '',
    sections.join('\n\n'),
    '',
  ].join('\n');
}

/**
 * Crucible's API index, with `src/operations` and `src/shapes` links pointed
 * at the page that documents them. A type without a page keeps its `src/` file.
 * Resource pages and the changelog are added: Crucible's index does not list
 * them, and they live under this path.
 */
export function apiLlmsTxt(): string {
  const file = join(/* turbopackIgnore: true */ process.cwd(), 'public', 'docs', 'api', 'llms.txt');
  const rewritten = readFileSync(file, 'utf8')
    .replace(/\r\n/g, '\n')
    .replace(/\]\(([^)\s]+)\)/g, (full, href: string) => {
      const mapped = mapApiHref(href);
      return mapped === href ? full : `](${mapped})`;
    });
  const extra = [
    '## Resources',
    '',
    ...source
      .getPages()
      .filter((page) => page.type === 'api' && page.data.api.kind === 'resource')
      .map((page) => link(page.data.title, pageMarkdownUrl(page.url), page.data.description)),
    '',
    '## Changelog',
    '',
    ...source
      .getPages()
      .filter((page) => page.type === 'api' && page.data.api.kind === 'changelog')
      .map((page) => link(page.data.title, pageMarkdownUrl(page.url), page.data.description)),
    '',
  ].join('\n');
  const marker = '\n## Optional\n';
  const optional = rewritten.indexOf(marker);
  if (optional === -1) return `${rewritten.trim()}\n\n${extra}`;
  return `${rewritten.slice(0, optional).trimEnd()}\n\n${extra}${rewritten.slice(optional + 1)}`;
}

function mapApiHref(href: string): string {
  if (href === 'src/index.md') return '/docs/api.md';
  const operation = href.match(/^src\/operations\/API_([A-Za-z0-9]+)\.md$/);
  if (operation) {
    const slug = kebab(operation[1]);
    return source.getPage(['api', slug]) ? `/docs/api/${slug}.md` : `/docs/api/${href}`;
  }
  const shape = href.match(/^src\/shapes\/([A-Za-z0-9]+)\.md$/);
  if (shape) {
    const slug = kebab(shape[1]);
    return source.getPage(['api', 'types', slug]) ? `/docs/api/types/${slug}.md` : `/docs/api/src/shapes/${shape[1]}.md`;
  }
  if (href.startsWith('src/')) return `/docs/api/${href}`;
  return href;
}
