// Verifies that every internal #fragment link in the exported HTML under out/
// resolves to a real id on its target page. Runs as the final step of
// `npm run build` so a TOC or cross-link can never ship pointing at a missing
// section (for example, a type page whose `Used by` section is omitted).
//
//   node scripts/check-fragments.mjs [outDir]
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';

const BASE_ORIGIN = 'https://example.invalid';
const CLOSE_TAG_RE = {
  script: /<\/script(?=[\s>/]|$)/gi,
  style: /<\/style(?=[\s>/]|$)/gi,
};

function decodeEntities(value) {
  return value.replace(/&(#x[0-9a-f]+|#[0-9]+|[a-z]+);/gi, (match, entity) => {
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
      default: return match;
    }
  });
}

function isWhitespace(ch) {
  return ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r' || ch === '\f';
}

function isNameStart(ch) {
  return (ch >= 'A' && ch <= 'Z') || (ch >= 'a' && ch <= 'z');
}

function isTagNameChar(ch) {
  return isNameStart(ch) || (ch >= '0' && ch <= '9') || ch === '-' || ch === ':' || ch === '_';
}

function findCloseTagEnd(html, start, tagName) {
  const re = CLOSE_TAG_RE[tagName];
  re.lastIndex = start;
  const match = re.exec(html);
  if (!match) return html.length;
  const gt = html.indexOf('>', match.index + match[0].length);
  return gt === -1 ? html.length : gt + 1;
}

/**
 * Linear-time HTML scanner collecting DOM element `id`s and `<a href>` / `<area href>`
 * values while skipping comments, `<script>`, `<style>`, and `<template>` subtrees.
 */
function scanHtml(html) {
  const ids = new Set();
  const hrefs = [];
  let templateDepth = 0;
  let i = 0;
  const n = html.length;

  while (i < n) {
    const lt = html.indexOf('<', i);
    if (lt === -1) break;
    i = lt;

    // HTML comment
    if (html.startsWith('<!--', i)) {
      const end = html.indexOf('-->', i + 4);
      i = end === -1 ? n : end + 3;
      continue;
    }

    // Closing tag
    if (html[i + 1] === '/') {
      let j = i + 2;
      while (j < n && isTagNameChar(html[j])) j++;
      const closeName = html.slice(i + 2, j).toLowerCase();
      const gt = html.indexOf('>', j);
      i = gt === -1 ? n : gt + 1;
      if (closeName === 'template' && templateDepth > 0) templateDepth--;
      continue;
    }

    // Declaration / processing instruction / non-tag `<`
    if (!html[i + 1] || !isNameStart(html[i + 1])) {
      i++;
      continue;
    }

    // Opening tag name
    let j = i + 1;
    while (j < n && isTagNameChar(html[j])) j++;
    const tagName = html.slice(i + 1, j).toLowerCase();

    let selfClosing = false;
    let idAttr;
    let hrefAttr;

    // Parse attributes up to `>`
    while (j < n) {
      while (j < n && isWhitespace(html[j])) j++;
      if (j >= n) break;
      if (html[j] === '>') {
        j++;
        break;
      }
      if (html[j] === '/') {
        if (html[j + 1] === '>') {
          selfClosing = true;
          j += 2;
          break;
        }
        j++;
        continue;
      }

      const nameStart = j;
      while (j < n && !isWhitespace(html[j]) && html[j] !== '=' && html[j] !== '>' && html[j] !== '/') j++;
      const attrName = html.slice(nameStart, j).toLowerCase();

      while (j < n && isWhitespace(html[j])) j++;
      let attrValue = '';
      if (html[j] === '=') {
        j++;
        while (j < n && isWhitespace(html[j])) j++;
        if (html[j] === '"' || html[j] === "'") {
          const quote = html[j++];
          const valStart = j;
          const closeQuote = html.indexOf(quote, j);
          if (closeQuote === -1) {
            attrValue = html.slice(valStart);
            j = n;
          } else {
            attrValue = html.slice(valStart, closeQuote);
            j = closeQuote + 1;
          }
        } else {
          const valStart = j;
          while (j < n && !isWhitespace(html[j]) && html[j] !== '>') j++;
          attrValue = html.slice(valStart, j);
        }
      }

      if (attrName === 'id' && idAttr === undefined) idAttr = attrValue;
      else if (attrName === 'href' && hrefAttr === undefined) hrefAttr = attrValue;
    }

    i = j;

    if (tagName === 'template') {
      if (templateDepth === 0 && idAttr !== undefined) {
        const decodedId = decodeEntities(idAttr);
        if (decodedId) ids.add(decodedId);
      }
      if (!selfClosing) templateDepth++;
      continue;
    }

    if (tagName === 'script' || tagName === 'style') {
      if (!selfClosing) i = findCloseTagEnd(html, i, tagName);
      continue;
    }

    if (templateDepth > 0) continue;

    if (idAttr !== undefined) {
      const decodedId = decodeEntities(idAttr);
      if (decodedId) ids.add(decodedId);
    }
    if ((tagName === 'a' || tagName === 'area') && hrefAttr !== undefined) {
      hrefs.push(decodeEntities(hrefAttr));
    }
  }

  return { ids, hrefs };
}

function htmlFiles(dir) {
  const found = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) found.push(...htmlFiles(full));
    else if (entry.isFile() && entry.name.endsWith('.html')) found.push(full);
  }
  return found;
}

function routeForFile(outDir, file) {
  const rel = relative(outDir, file).split(sep).join('/');
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) return `/${rel.slice(0, -'index.html'.length)}`;
  return `/${rel}`;
}

function resolveTargetFile(outDir, pathname, idsByFile) {
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  const trimmed = decodedPath.replace(/^\/+/, '');
  const candidates = [];
  if (trimmed === '') {
    candidates.push(join(outDir, 'index.html'));
  } else if (trimmed.endsWith('.html')) {
    candidates.push(join(outDir, trimmed));
  } else {
    const bare = trimmed.replace(/\/+$/, '');
    candidates.push(join(outDir, bare, 'index.html'), join(outDir, `${bare}.html`));
  }
  for (const candidate of candidates) {
    if (idsByFile.has(candidate)) return candidate;
  }
  return null;
}

const outDir = resolve(process.argv[2] ?? join(process.cwd(), 'out'));
if (!existsSync(outDir) || !statSync(outDir).isDirectory()) {
  console.error(`Fragment check failed: output directory ${JSON.stringify(outDir)} does not exist.`);
  process.exit(1);
}

const files = htmlFiles(outDir).sort();
if (files.length === 0) {
  console.error(`Fragment check failed: no HTML files found under ${JSON.stringify(outDir)}.`);
  process.exit(1);
}

const scanned = new Map();
const idsByFile = new Map();
for (const file of files) {
  const result = scanHtml(readFileSync(file, 'utf8'));
  scanned.set(file, result);
  idsByFile.set(file, result.ids);
}

const errors = [];
let samePageChecked = 0;
let crossPageChecked = 0;

for (const file of files) {
  const route = routeForFile(outDir, file);
  const pageUrl = new URL(route, BASE_ORIGIN);
  const { ids, hrefs } = scanned.get(file);

  for (const href of hrefs) {
    const trimmed = href.trim();
    if (!trimmed || !trimmed.includes('#')) continue;

    let resolved;
    try {
      resolved = new URL(trimmed, pageUrl);
    } catch {
      continue;
    }
    if (resolved.origin !== BASE_ORIGIN) continue;

    const rawFragment = resolved.hash.slice(1);
    if (!rawFragment) continue;

    let decodedFragment;
    try {
      decodedFragment = decodeURIComponent(rawFragment);
    } catch {
      errors.push(`${route}: malformed percent-encoding in fragment link ${JSON.stringify(trimmed)}`);
      continue;
    }

    const isSamePage = resolved.pathname === pageUrl.pathname;
    if (isSamePage) {
      samePageChecked++;
      if (!ids.has(decodedFragment) && !ids.has(rawFragment)) {
        errors.push(`${route}: missing same-page fragment ${JSON.stringify(trimmed)}`);
      }
      continue;
    }

    const targetFile = resolveTargetFile(outDir, resolved.pathname, idsByFile);
    if (!targetFile) {
      if (resolved.pathname === '/docs' || resolved.pathname.startsWith('/docs/')) {
        crossPageChecked++;
        errors.push(`${route}: fragment link ${JSON.stringify(trimmed)} points to missing page ${JSON.stringify(resolved.pathname)}`);
      }
      continue;
    }

    crossPageChecked++;
    const targetIds = idsByFile.get(targetFile);
    if (!targetIds.has(decodedFragment) && !targetIds.has(rawFragment)) {
      errors.push(`${route}: missing target fragment in ${JSON.stringify(trimmed)}`);
    }
  }
}

if (errors.length) {
  console.error(
    `Fragment check failed (${errors.length} broken fragment link${errors.length === 1 ? '' : 's'}):\n  ${errors.slice(0, 50).join('\n  ')}`,
  );
  process.exit(1);
}

console.log(
  `Fragment check passed: ${files.length} HTML files, ${samePageChecked} same-page and ${crossPageChecked} cross-page fragment links validated.`,
);
