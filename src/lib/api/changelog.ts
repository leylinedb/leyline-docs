import type { Change, Description, Release } from './describe';
import { CHANGELOG_URL, releaseAnchor } from './reference';

/**
 * The API's releases as a changelog, from the release chain Crucible writes
 * into describe.json (and alone into changes.json): newest first, each with
 * its migration's prose, its sunset, the operations it retired, and every
 * change with what a client of the release before it sees instead.
 */

export const SITE = 'https://leylinedb.com';

export function releasesNewestFirst(d: Description): Release[] {
  return [...(d.versions?.releases ?? [])].reverse();
}

/** `com.leylinedb#GetGraphOutput$name` -> `GetGraphOutput.name`. */
export function localName(id: string): string {
  return (id.split('#')[1] ?? id).replace('$', '.');
}

function older(change: Change): Record<string, unknown> {
  return (change.older ?? {}) as Record<string, unknown>;
}

/**
 * One line per change, in model terms. The renderer links the subject; this
 * is also the feed's plain text.
 */
export function changeSentence(change: Change): string {
  const was = older(change);
  const member = change.shape && change.member ? `${localName(change.shape)}.${change.member}` : '';
  switch (change.kind) {
    case 'rename':
      return `${member} was renamed from ${String(was.member)}.`;
    case 'require':
      return was.filled === 'default'
        ? `${member} is now required; a request from an older client gets ${JSON.stringify(was.default)}.`
        : `${member} is now required; the service fills it for older clients.`;
    case 'addEnumValue':
      return `${localName(change.shape!)} gained ${change.value}; older clients receive ${String(was.value)} instead.`;
    case 'addError':
      return `${localName(change.operation!)} can return ${localName(change.error!)}; older clients receive ${localName(String(was.error))} instead.`;
    case 'move':
      return `${localName(change.operation!)} moved to ${change.method ?? ''} ${change.uri ?? ''}, from ${String(was.method)} ${String(was.uri)}.`;
    case 'reshape':
      return `${localName(change.shape!)} was reshaped.`;
    case 'retype':
      return `${member} has a new type.`;
    case 'removeOperation':
      return `${localName(change.operation!)} was removed.`;
    case 'behavior':
      return `${localName(change.operation!)} changed behaviour.`;
    default:
      return `${change.kind}: ${change.subjects.map(localName).join(', ')}.`;
  }
}

/** A release named for its date ("2026-09-04") is dated in the feed. */
function releaseDate(name: string): Date | undefined {
  return /^\d{4}-\d{2}-\d{2}$/.test(name) ? new Date(`${name}T00:00:00Z`) : undefined;
}

function xml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** The changelog as RSS 2.0, one item per release. */
export function feed(d: Description): string {
  const link = `${SITE}${CHANGELOG_URL}`;
  const items = releasesNewestFirst(d).map((release) => {
    const date = releaseDate(release.name);
    const lines = [
      release.documentation.text,
      ...release.changes.map(changeSentence),
      ...release.retired.map((id) => `${localName(id)} is retired.`),
      release.sunset ? `Sunsets after ${release.sunset}.` : '',
    ].filter(Boolean);
    return [
      '    <item>',
      `      <title>${xml(`${d.service.title || d.service.name} API ${release.name}`)}</title>`,
      `      <link>${xml(`${link}#${releaseAnchor(release.name)}`)}</link>`,
      `      <guid isPermaLink="false">${xml(`${d.service.id}/${release.name}`)}</guid>`,
      date ? `      <pubDate>${date.toUTCString()}</pubDate>` : '',
      `      <description>${xml(lines.join('\n') || `Release ${release.name}.`)}</description>`,
      '    </item>',
    ]
      .filter(Boolean)
      .join('\n');
  });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0">',
    '  <channel>',
    `    <title>${xml(`${d.service.title || d.service.name} API changelog`)}</title>`,
    `    <link>${xml(link)}</link>`,
    '    <description>Every release of the API and what changed in it.</description>',
    ...items,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');
}
