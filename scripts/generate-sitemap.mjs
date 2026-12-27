// Generates out/docs/sitemap.xml listing every canonical HTML documentation
// page emitted under out/docs/**/index.html, matching `trailingSlash: true`.
// Non-HTML assets, `.md` twins, `llms.txt`, and `__next.*.txt` files are
// excluded automatically because only `index.html` files are indexed.
import { existsSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';

const SITE_ORIGIN = 'https://leylinedb.com';

function escapeXml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function collectIndexHtml(dir) {
  const found = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) found.push(...collectIndexHtml(full));
    else if (entry.isFile() && entry.name === 'index.html') found.push(full);
  }
  return found;
}

const outDir = resolve(process.argv[2] ?? join(process.cwd(), 'out'));
const docsDir = join(outDir, 'docs');
if (!existsSync(docsDir) || !statSync(docsDir).isDirectory()) {
  console.error(`Sitemap generation failed: ${docsDir} does not exist.`);
  process.exit(1);
}

const urls = collectIndexHtml(docsDir).map((file) => {
  const rel = relative(docsDir, file).split(sep).join('/');
  if (rel === 'index.html') return `${SITE_ORIGIN}/docs/`;
  const dir = rel.slice(0, -'/index.html'.length);
  const encoded = dir.split('/').map(encodeURIComponent).join('/');
  return `${SITE_ORIGIN}/docs/${encoded}/`;
});

if (urls.length === 0) {
  console.error(`Sitemap generation failed: no index.html pages found under ${docsDir}.`);
  process.exit(1);
}

urls.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));

const lines = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`),
  '</urlset>',
  '',
];

const dest = join(docsDir, 'sitemap.xml');
writeFileSync(dest, lines.join('\n'), 'utf8');
console.log(`Generated ${dest} with ${urls.length} URLs.`);
