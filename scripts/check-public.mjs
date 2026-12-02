// This repository is public. Fails when a tracked file names something
// that is not: a private organization, a private package registry or a
// retired private repository. The names are assembled here so this file
// passes its own check.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const PRIVATE = [
  ['operation', 'leyline'].join('-'),
  ['npm', 'pkg', 'github', 'com'].join('.'),
  ['leyline', 'rs'].join('-'),
];

const tracked = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })
  .split('\0')
  .filter(Boolean);

const found = [];
for (const path of tracked) {
  let text;
  try {
    text = readFileSync(path, 'latin1').toLowerCase();
  } catch (error) {
    // Deleted in the working tree but not yet in the index: nothing to read.
    if (error.code === 'ENOENT') continue;
    throw error;
  }
  for (const name of PRIVATE) {
    if (path.toLowerCase().includes(name)) found.push(`${path}: its path names ${name}`);
    let line = 1;
    let from = 0;
    for (let at = text.indexOf(name); at !== -1; at = text.indexOf(name, at + 1)) {
      for (; from < at; from++) if (text.charCodeAt(from) === 10) line++;
      found.push(`${path}:${line}: names ${name}`);
    }
  }
}

if (found.length) {
  console.error(`${found.length} private reference${found.length === 1 ? '' : 's'} in tracked files:\n${found.slice(0, 50).join('\n')}`);
  process.exit(1);
}
console.log(`No private references in ${tracked.length} tracked files.`);
