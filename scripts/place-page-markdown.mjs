// The Markdown route exports under out/markdown, because it cannot live on the
// docs catch-all. Static hosting does not apply the dev rewrite, so each file
// is moved to the page path it documents: out/markdown/cypher/algorithms
// becomes out/docs/cypher/algorithms.md, and the docs root becomes out/docs.md.
import { mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';

const out = join(process.cwd(), 'out');
const src = join(out, 'markdown');

function files(dir) {
  const found = [];
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) found.push(...files(path));
    else found.push(path);
  }
  return found;
}

if (!statSync(src, { throwIfNoEntry: false })?.isDirectory()) {
  console.error(`missing ${src}: the Markdown route did not export`);
  process.exit(1);
}

let placed = 0;
for (const file of files(src)) {
  let rel = relative(src, file).split(sep).join('/');
  if (rel.endsWith('.meta') || rel.includes('__next')) continue;
  // A trailing-slash export writes a route as a directory index. The route
  // path itself is the page path, so drop that index before adding .md.
  if (rel.endsWith('/index.html')) rel = rel.slice(0, -'/index.html'.length);
  else if (rel.endsWith('.html')) rel = rel.slice(0, -'.html'.length);
  // Each route ends in a `page` file so a folder index is not also a directory.
  if (rel.endsWith('/page')) rel = rel.slice(0, -'/page'.length);
  else if (rel === 'page') rel = '';

  const dest = rel === '' ? join(out, 'docs.md') : join(out, 'docs', `${rel}.md`);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, readFileSync(file));
  placed += 1;
}

rmSync(src, { recursive: true, force: true });
if (!statSync(join(out, 'docs.md'), { throwIfNoEntry: false })?.isFile()) {
  console.error('the docs root has no docs.md');
  process.exit(1);
}

// The index routes export beside the pages. Static hosting does not apply
// the dev rewrites, so copy them onto the paths agents request.
function placeIndex(name, dest) {
  const file = join(out, 'indexes', name);
  if (!statSync(file, { throwIfNoEntry: false })?.isFile()) {
    console.error(`missing ${file}: the llms.txt route did not export`);
    process.exit(1);
  }
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, readFileSync(file));
}
placeIndex('docs', join(out, 'docs', 'llms.txt'));
const apiIndex = join(out, 'docs', 'api', 'llms.txt');
placeIndex('api', apiIndex);
const apiIndexUrl = new URL('https://example.invalid/docs/api/llms.txt');
for (const [, href] of readFileSync(apiIndex, 'utf8').matchAll(/\]\(([^)\s]+)\)/g)) {
  const url = new URL(href, apiIndexUrl);
  if (url.origin !== apiIndexUrl.origin) continue;
  const target = join(out, decodeURIComponent(url.pathname));
  if (!statSync(target, { throwIfNoEntry: false })?.isFile()) {
    throw new Error(`API llms.txt links to a missing file: ${href}`);
  }
}
rmSync(join(out, 'indexes'), { recursive: true, force: true });

console.log(`placed ${placed} Markdown pages`);
