// Checks that the API reference in this checkout is whole and agrees with
// itself, before a build reads it. A release pull request replaces the
// reference as a set (see "The API reference" in README.md), so a missing
// or mismatched file means the set was edited by hand or copied in part.
//
//   node scripts/check-reference.mjs               fails when there is no reference
//   node scripts/check-reference.mjs --if-present  passes when there is none at all,
//                                                  for a checkout made before the first release
import { appendFileSync, existsSync, lstatSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const DATA = ['changes.json', 'describe.json', 'openapi.json', 'sdks.json'];
const DOWNLOADS = [...DATA, 'llms.txt', 'llms-full.txt'];
const INPUTS = 'api';
const SERVED = 'public/docs/api';
const INVENTORY = `${INPUTS}/.crucible`;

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

console.log(`API reference ${packageVersion}: API version ${describe.service.version}, ${Object.keys(sdks.sdks).length} SDKs, ${present.size} files.`);
output(true);
