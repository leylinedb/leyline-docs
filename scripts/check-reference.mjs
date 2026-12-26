// Checks that the API reference in this checkout is whole and agrees with
// itself, before a build reads it. A release pull request replaces the
// reference as a set (see "The API reference" in README.md), so a missing
// or mismatched file means the set was edited by hand or copied in part.
//
//   node scripts/check-reference.mjs               fails when there is no reference
//   node scripts/check-reference.mjs --if-present  passes when there is none at all,
//                                                  for a checkout made before the first release
import { appendFileSync, existsSync, lstatSync, readFileSync, readdirSync } from 'node:fs';

const DATA = ['changes.json', 'describe.json', 'openapi.json', 'sdks.json'];
const DOWNLOADS = [...DATA, 'llms.txt', 'llms-full.txt'];
const INPUTS = 'api';
const SERVED = 'public/docs/api';
const GUIDES = 'content/docs';
const INVENTORY = `${INPUTS}/.crucible`;

function kebab(name) {
  return name
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
    .toLowerCase();
}

function stripInlineCode(line) {
  let out = '';
  let i = 0;
  while (i < line.length) {
    if (line[i] !== '`') {
      out += line[i++];
      continue;
    }
    let ticks = 0;
    while (i + ticks < line.length && line[i + ticks] === '`') ticks++;
    const delimiter = '`'.repeat(ticks);
    const close = line.indexOf(delimiter, i + ticks);
    if (close === -1) {
      out += line.slice(i);
      break;
    }
    i = close + ticks;
  }
  return out;
}

function buildValidApiRoutes(describe, present) {
  const routes = new Set([
    '/docs/api',
    '/docs/api.md',
    '/docs/api/changelog',
    '/docs/api/changelog.md',
    '/docs/api/changelog.xml',
  ]);

  // Mirror src/lib/api/source.ts and src/lib/api/reference.ts: only
  // operations and resources placed via navigation get pages.
  for (const entry of describe.navigation ?? []) {
    if (entry.resource && describe.resources?.[entry.resource]) {
      const slug = kebab(describe.resources[entry.resource].name);
      routes.add(`/docs/api/resources/${slug}`);
      routes.add(`/docs/api/resources/${slug}.md`);
    }
    for (const opId of entry.operations ?? []) {
      const op = describe.operations?.[opId];
      if (!op) continue;
      const slug = kebab(op.name);
      routes.add(`/docs/api/${slug}`);
      routes.add(`/docs/api/${slug}.md`);
    }
  }

  // Only non-I/O structures, unions, and enums get /docs/api/types/<slug>/ pages.
  const ioShapes = new Set();
  for (const op of Object.values(describe.operations ?? {})) {
    if (op.input) ioShapes.add(op.input);
    if (op.output) ioShapes.add(op.output);
  }
  const pagedShapeKinds = new Set(['structure', 'union', 'enum', 'intEnum']);
  for (const shape of Object.values(describe.shapes ?? {})) {
    if (!pagedShapeKinds.has(shape.kind) || ioShapes.has(shape.id)) continue;
    const slug = kebab(shape.name);
    routes.add(`/docs/api/types/${slug}`);
    routes.add(`/docs/api/types/${slug}.md`);
  }

  // Served reference downloads and generated Markdown sources under public/docs/api/.
  for (const path of present) {
    if (path.startsWith(`${SERVED}/`)) {
      routes.add(`/${path.slice('public/'.length)}`);
    }
  }
  return routes;
}

function validateGuideApiLinks(describe, present) {
  if (!existsSync(GUIDES)) return 0;
  const validRoutes = buildValidApiRoutes(describe, present);
  const guideFiles = files(GUIDES)
    .filter((path) => /\.(?:md|mdx)$/i.test(path))
    .sort();
  const broken = [];
  let checked = 0;

  const patterns = [
    /\]\(\s*(?:<(\/docs\/api(?:\.md|\/[^>\s]*)?(?:[?#][^>\s]*)?)>|(\/docs\/api(?:\.md|\/[^\s)]*)?(?:[?#][^\s)]*)?))(?:\s+[^)]*)?\)/g,
    /^\s*\[[^\]]+\]:\s*(?:<(\/docs\/api(?:\.md|\/[^>\s]*)?(?:[?#][^>\s]*)?)>|(\/docs\/api(?:\.md|\/[^\s]*)?(?:[?#][^\s]*)?))(?:\s|$)/g,
    /\bhref\s*=\s*\{?\s*(?:"(\/docs\/api(?:\.md|\/[^"?#]*)?(?:[?#][^"]*)?)"|'(\/docs\/api(?:\.md|\/[^'?#]*)?(?:[?#][^']*)?)')\s*\}?/g,
  ];

  for (const file of guideFiles) {
    const lines = readFileSync(file, 'utf8').split(/\r?\n/);
    let fence = null;
    for (let i = 0; i < lines.length; i++) {
      const rawLine = lines[i];
      const fenceMatch = rawLine.match(/^\s*(`{3,}|~{3,})(.*)$/);
      if (fenceMatch) {
        const [, marker, rest] = fenceMatch;
        if (!fence) {
          // CommonMark backtick info strings cannot contain backticks, so a
          // single-line inline code span like ```foo``` does not open a fence.
          if (marker[0] !== '`' || !rest.includes('`')) {
            fence = { char: marker[0], len: marker.length };
            continue;
          }
        } else if (marker[0] === fence.char && marker.length >= fence.len && rest.trim() === '') {
          fence = null;
          continue;
        }
      }
      if (fence) continue;

      const line = stripInlineCode(rawLine);
      for (const pattern of patterns) {
        pattern.lastIndex = 0;
        for (const match of line.matchAll(pattern)) {
          const href = match[1] ?? match[2];
          if (!href) continue;
          checked++;
          const withoutSuffix = href.split(/[?#]/)[0];
          const hasTrailingSlash = withoutSuffix.endsWith('/');
          const normalized = hasTrailingSlash ? withoutSuffix.replace(/\/+$/, '') : withoutSuffix;
          const fileRouteWithSlash = hasTrailingSlash && /\.[a-z0-9]+$/i.test(normalized);
          if (fileRouteWithSlash || !validRoutes.has(normalized)) {
            broken.push(`${file}:${i + 1}: broken API reference link ${JSON.stringify(href)}`);
          }
        }
      }
    }
  }

  if (broken.length) {
    fail(
      `dead /docs/api/ link${broken.length === 1 ? '' : 's'} in guides (${broken.length} issue${broken.length === 1 ? '' : 's'}):\n  ${broken.slice(0, 50).join('\n  ')}`,
    );
  }
  return checked;
}

// Allowlist for Crucible-generated HTML rendered with dangerouslySetInnerHTML.
// Any unexpected tag, attribute, or URL scheme fails the check before build.
const ALLOWED_HTML_TAGS = new Set([
  'a', 'b', 'blockquote', 'br', 'code', 'dd', 'del', 'dl', 'dt',
  'em', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'hr', 'i', 'li', 'ol',
  'p', 'pre', 'span', 'strong', 'sub', 'sup', 'table', 'tbody',
  'td', 'tfoot', 'th', 'thead', 'tr', 'ul',
]);

const ALLOWED_HTML_ATTRS = {
  a: new Set(['href', 'data-crucible-ref', 'data-crucible-operation', 'title']),
  code: new Set(['class']),
  th: new Set(['align']),
  td: new Set(['align']),
};

const ALLOWED_HREF_SCHEMES = new Set(['https', 'http']);
const SAFE_REF_PART = /^[A-Za-z0-9_.-]+$/;
const SAFE_CODE_CLASS = /^language-[A-Za-z0-9_+-]+$/;
const SAFE_ALIGN = new Set(['left', 'right', 'center']);

function decodeEntities(value) {
  return value.replace(/&(#x[0-9a-f]+|#[0-9]+|[a-z]+);?/gi, (match, entity) => {
    const lower = entity.toLowerCase();
    if (lower.startsWith('#x')) {
      const code = Number.parseInt(lower.slice(2), 16);
      return Number.isFinite(code) && code >= 0 && code <= 0x10ffff ? String.fromCodePoint(code) : match;
    }
    if (lower.startsWith('#')) {
      const code = Number.parseInt(lower.slice(1), 10);
      return Number.isFinite(code) && code >= 0 && code <= 0x10ffff ? String.fromCodePoint(code) : match;
    }
    switch (lower) {
      case 'amp': return '&';
      case 'lt': return '<';
      case 'gt': return '>';
      case 'quot': return '"';
      case 'apos': return "'";
      case 'colon': return ':';
      case 'tab': return '\t';
      case 'newline': return '\n';
      default: return match;
    }
  });
}

function isAllowedHref(rawValue) {
  const decoded = decodeEntities(rawValue);
  // Strip ASCII control characters and whitespace when checking the scheme,
  // matching browser URL-parser normalization against obfuscated schemes.
  const normalized = decoded.replace(/[\u0000-\u0020\u007f]+/g, '');
  if (!normalized || normalized.startsWith('//')) return false;
  const scheme = normalized.match(/^([A-Za-z][A-Za-z0-9+.-]*):/);
  if (scheme) return ALLOWED_HREF_SCHEMES.has(scheme[1].toLowerCase());
  // Relative URL: must start with `/` or `#` and not contain `:` before path/query/hash.
  if (normalized.startsWith('/') || normalized.startsWith('#')) return true;
  return false;
}

function validateHtmlString(html, location, errors) {
  let cursor = 0;
  const tagPattern = /<(\/?)([A-Za-z][A-Za-z0-9-]*)([^<>]*)>/g;
  for (const match of html.matchAll(tagPattern)) {
    const before = html.slice(cursor, match.index);
    if (before.includes('<') || before.includes('>')) {
      errors.push(`${location}: contains unexpected raw angle bracket or malformed HTML`);
      return;
    }
    cursor = match.index + match[0].length;

    const isClose = match[1] === '/';
    const tag = match[2].toLowerCase();
    const rawAttrs = match[3];

    if (!ALLOWED_HTML_TAGS.has(tag)) {
      errors.push(`${location}: disallowed HTML tag <${isClose ? '/' : ''}${tag}>`);
      continue;
    }
    if (isClose) {
      if (rawAttrs.trim() !== '') {
        errors.push(`${location}: closing tag </${tag}> has unexpected attributes`);
      }
      continue;
    }

    const allowedForTag = ALLOWED_HTML_ATTRS[tag] ?? new Set();
    let rest = rawAttrs.replace(/\/\s*$/, '');
    const attrPattern = /^\s+([A-Za-z][A-Za-z0-9_:-]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'))?/;
    const seenAttrs = new Set();
    while (rest.trim().length > 0) {
      const attrMatch = rest.match(attrPattern);
      if (!attrMatch) {
        errors.push(`${location}: malformed attribute on <${tag}> near ${JSON.stringify(rest.slice(0, 40))}`);
        break;
      }
      rest = rest.slice(attrMatch[0].length);
      const name = attrMatch[1].toLowerCase();
      const value = attrMatch[2] ?? attrMatch[3];
      if (value === undefined) {
        errors.push(`${location}: attribute ${name} on <${tag}> must be quoted`);
        continue;
      }
      if (seenAttrs.has(name)) {
        errors.push(`${location}: duplicate attribute ${name} on <${tag}>`);
        continue;
      }
      seenAttrs.add(name);
      if (!allowedForTag.has(name)) {
        errors.push(`${location}: disallowed attribute ${name} on <${tag}>`);
        continue;
      }
      if (name === 'href' && !isAllowedHref(value)) {
        errors.push(`${location}: disallowed href URL ${JSON.stringify(value)}`);
      }
      if (name === 'data-crucible-ref') {
        const decodedRef = decodeEntities(value);
        const parts = decodedRef.split('$');
        if (parts.length > 2 || (parts.length === 2 && !SAFE_REF_PART.test(parts[1]))) {
          errors.push(`${location}: invalid data-crucible-ref fragment ${JSON.stringify(decodedRef)}`);
        }
      }
      if (name === 'class' && !SAFE_CODE_CLASS.test(value)) {
        errors.push(`${location}: disallowed class ${JSON.stringify(value)} on <${tag}>`);
      }
      if (name === 'align' && !SAFE_ALIGN.has(value.toLowerCase())) {
        errors.push(`${location}: disallowed align ${JSON.stringify(value)} on <${tag}>`);
      }
    }
  }
  const tail = html.slice(cursor);
  if (tail.includes('<') || tail.includes('>')) {
    errors.push(`${location}: contains unexpected raw angle bracket or malformed HTML`);
  }
}

function validateReferenceHtml(root, label) {
  const errors = [];
  let checked = 0;
  function walk(node, path) {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) {
      for (let i = 0; i < node.length; i++) walk(node[i], `${path}[${i}]`);
      return;
    }
    for (const [key, value] of Object.entries(node)) {
      const next = path ? `${path}.${key}` : key;
      if ((key === 'html' || key === 'noteHtml') && typeof value === 'string') {
        checked++;
        validateHtmlString(value, `${label}:${next}`, errors);
      } else {
        walk(value, next);
      }
    }
  }
  walk(root, '');
  if (errors.length) {
    fail(`unsafe HTML in ${label} (${errors.length} issue${errors.length === 1 ? '' : 's'}):\n  ${errors.slice(0, 20).join('\n  ')}`);
  }
  return checked;
}

function fail(message) {
  console.error(`API reference check failed: ${message}`);
  process.exit(1);
}

function output(present) {
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `present=${present}\n`);
}

function files(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = `${directory}/${entry.name}`;
    if (entry.isDirectory()) return files(path);
    if (!entry.isFile()) fail(`${path} is not a regular file`);
    return [path];
  });
}

function json(path) {
  if (!existsSync(path)) fail(`${path} is missing`);
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch (error) {
    return fail(`${path} is not JSON: ${error.message}`);
  }
}

function same(label, values) {
  const distinct = [...new Set(Object.values(values).map((value) => JSON.stringify(value)))];
  if (distinct.length !== 1 || distinct[0] === undefined) {
    fail(`${label} disagrees: ${Object.entries(values).map(([file, value]) => `${file} says ${JSON.stringify(value)}`).join(', ')}`);
  }
}

if (!existsSync(INPUTS) && !existsSync(SERVED)) {
  if (process.argv.includes('--if-present')) {
    console.log(`No API reference in this checkout yet (${INPUTS}/ and ${SERVED}/ are absent). The first release pull request adds it; until then the site cannot be built.`);
    output(false);
    process.exit(0);
  }
  fail(`${INPUTS}/ and ${SERVED}/ are absent. See "The API reference" in README.md.`);
}

const { packageVersion } = json(`${INPUTS}/reference-version.json`);
if (typeof packageVersion !== 'string' || !/^\d+\.\d+\.\d+(?:[-+.][\w.+-]+)?$/.test(packageVersion)) {
  fail(`${INPUTS}/reference-version.json names no release: ${JSON.stringify(packageVersion)}`);
}

const [changes, describe, openapi, sdks] = DATA.map((name) => json(`${INPUTS}/${name}`));
for (const [name, parsed, format] of [
  ['describe.json', describe, 'crucible.describe/1'],
  ['sdks.json', sdks, 'crucible.sdks/1'],
  ['changes.json', changes, 'crucible.changes/1'],
]) {
  if (parsed.format !== format) fail(`${INPUTS}/${name} has format ${JSON.stringify(parsed.format)}, expected ${format}`);
}
if (typeof openapi.openapi !== 'string' || !openapi.openapi.startsWith('3.')) {
  fail(`${INPUTS}/openapi.json is not an OpenAPI 3 document`);
}
same('The service', {
  'describe.json': describe.service?.id,
  'sdks.json': sdks.service,
  'changes.json': changes.service,
  'openapi.json': openapi['x-crucible-service'],
});
same('The API version', {
  'describe.json': describe.service?.version,
  'openapi.json': openapi.info?.version,
  ...(changes.versions ? { 'changes.json': changes.versions.current } : {}),
});

// The site reads api/ and serves public/docs/api/: one release, two copies.
for (const name of DOWNLOADS) {
  const served = `${SERVED}/${name}`;
  if (!existsSync(served) || !lstatSync(served).isFile()) fail(`${served} is missing`);
  if (DATA.includes(name) && !readFileSync(served).equals(readFileSync(`${INPUTS}/${name}`))) {
    fail(`${served} differs from ${INPUTS}/${name}: they are one release's file in two places`);
  }
}
if (!existsSync(`${SERVED}/src`) || files(`${SERVED}/src`).length === 0) fail(`${SERVED}/src has no Markdown pages`);

// The inventory is how the next release knows which files it may replace.
// Without it, or with a file it does not list, that release cannot be applied.
if (!existsSync(INVENTORY)) {
  fail(`${INVENTORY} is missing. A release pull request writes it with the reference; a reference copied in by hand blocks the next one.`);
}
const inventory = json(INVENTORY);
if (!Array.isArray(inventory) || inventory.some((name) => typeof name !== 'string')) fail(`${INVENTORY} is not a list of paths`);
const listed = new Set(inventory);
const present = new Set([...files(INPUTS), ...files(SERVED)].filter((path) => path !== INVENTORY));
const unlisted = [...present].filter((path) => !listed.has(path)).sort();
const absent = [...listed].filter((path) => !present.has(path)).sort();
if (unlisted.length) fail(`${INVENTORY} does not list ${unlisted.slice(0, 5).join(', ')}${unlisted.length > 5 ? ` and ${unlisted.length - 5} more` : ''}`);
if (absent.length) fail(`${INVENTORY} lists ${absent.slice(0, 5).join(', ')}${absent.length > 5 ? ` and ${absent.length - 5} more` : ''}, which ${absent.length === 1 ? 'is' : 'are'} missing`);

const htmlFieldsChecked =
  validateReferenceHtml(describe, `${INPUTS}/describe.json`) +
  validateReferenceHtml(sdks, `${INPUTS}/sdks.json`) +
  validateReferenceHtml(changes, `${INPUTS}/changes.json`);

const guideApiLinksChecked = validateGuideApiLinks(describe, present);

console.log(`API reference ${packageVersion}: API version ${describe.service.version}, ${Object.keys(sdks.sdks).length} SDKs, ${present.size} files, ${htmlFieldsChecked} HTML fields, ${guideApiLinksChecked} guide API links validated.`);
output(true);
