import type { Description, Member, Operation, Resource, Sdks, Shape } from './describe';
import type { FieldRules } from '@/components/api/field-tester';

/**
 * Everything the API reference derives from Crucible's output, kept apart
 * from the components so the page tree, the search index and the pages
 * agree on one set of URLs.
 */

export const API_BASE = '/docs/api';

/** `GetGraph` -> `get-graph`, `MfaRecovery` -> `mfa-recovery`. */
export function kebab(name: string): string {
  return name
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
    .toLowerCase();
}

export function operationUrl(op: Operation): string {
  return `${API_BASE}/${kebab(op.name)}/`;
}

export function shapeUrl(shape: Shape): string {
  return `${API_BASE}/types/${kebab(shape.name)}/`;
}

export function resourceUrl(resource: Resource): string {
  return `${API_BASE}/resources/${kebab(resource.name)}/`;
}

export const CHANGELOG_URL = `${API_BASE}/changelog/`;

/** The anchor of a release on the changelog page. */
export function releaseAnchor(name: string): string {
  return `release-${name.replace(/[^A-Za-z0-9.-]/g, '-')}`;
}

/**
 * Crucible's Markdown twin of an operation or type page, served beside the
 * reference from its own output (`src/`, linked from llms.txt).
 */
export function markdownUrl(kind: 'operation' | 'shape', name: string): string {
  return kind === 'operation' ? `${API_BASE}/src/operations/API_${name}.md` : `${API_BASE}/src/shapes/${name}.md`;
}

/** The whole reference's index for agents, which Crucible writes. */
export const LLMS_INDEX = `${API_BASE}/llms.txt`;

/** The API as an OpenAPI document, which Crucible writes beside the reference. */
export const OPENAPI_URL = `${API_BASE}/openapi.json`;

/**
 * Crucible's own Markdown for a reference page, where it writes one: the
 * overview, each operation and each type. A resource's page and the
 * changelog have no file here. The page a reader opens is served again as
 * Markdown at its own path (`/docs/api/get-graph.md`); that document rewrites
 * these links onto the page paths.
 */
export function apiMarkdownUrl(
  ref: { kind: 'overview' } | { kind: 'changelog' } | { kind: 'operation'; id: string } | { kind: 'shape'; id: string } | { kind: 'resource'; id: string },
  d: Description,
): string | undefined {
  if (ref.kind === 'overview') return `${API_BASE}/src/index.md`;
  if (ref.kind === 'operation') return markdownUrl('operation', d.operations[ref.id].name);
  if (ref.kind === 'shape') return markdownUrl('shape', d.shapes[ref.id].name);
  return undefined;
}

/** The id a field gets on a page, so a doc link can land on it. */
export function fieldId(prefix: 'm' | 'request' | 'response', name: string): string {
  return `${prefix}-${name}`;
}

/** Whether a shape renders a Values table rather than a Members list. */
export function isEnumShape(shape: Shape): boolean {
  return shape.kind === 'enum' || shape.kind === 'intEnum';
}

/**
 * Inputs and outputs are documented inline on their operation's page, and
 * scalars inline wherever a member uses them, so only the shapes a reader
 * would otherwise have nowhere to look up get a page of their own.
 */
export function hasPage(d: Description, shape: Shape): boolean {
  if (!['structure', 'union', 'enum', 'intEnum'].includes(shape.kind)) return false;
  return !ioOwners(d).has(shape.id);
}

/** Reverse member edges (`targetShapeId -> parentShapeIds`), cached per description. */
const reverseEdgesCache = new WeakMap<Description, Map<string, Set<string>>>();
function reverseEdges(d: Description): Map<string, Set<string>> {
  let edges = reverseEdgesCache.get(d);
  if (!edges) {
    edges = new Map();
    for (const shape of Object.values(d.shapes)) {
      for (const member of shape.members ?? []) {
        let parents = edges.get(member.target);
        if (!parents) {
          parents = new Set();
          edges.set(member.target, parents);
        }
        parents.add(shape.id);
      }
    }
    reverseEdgesCache.set(d, edges);
  }
  return edges;
}

/** Operations whose input, output, or errors reach this shape, directly or nested. */
export function usedBy(d: Description, shape: Shape): Operation[] {
  const parents = reverseEdges(d);
  const reachable = new Set<string>([shape.id]);
  const stack = [shape.id];
  while (stack.length > 0) {
    const current = stack.pop()!;
    for (const parent of parents.get(current) ?? []) {
      if (!reachable.has(parent)) {
        reachable.add(parent);
        stack.push(parent);
      }
    }
  }
  return Object.values(d.operations)
    .filter((op) => [op.input, op.output, ...op.errors].some((id) => id && reachable.has(id)))
    .sort((a, b) => a.name.localeCompare(b.name));
}

/** Each operation input or output shape, and the first operation using it. */
const ioCache = new WeakMap<Description, Map<string, { op: Operation; side: 'request' | 'response' }>>();
function ioOwners(d: Description) {
  let owners = ioCache.get(d);
  if (!owners) {
    owners = new Map();
    for (const op of Object.values(d.operations)) {
      if (op.input && !owners.has(op.input)) owners.set(op.input, { op, side: 'request' });
      if (op.output && !owners.has(op.output)) owners.set(op.output, { op, side: 'response' });
    }
    ioCache.set(d, owners);
  }
  return owners;
}

const SAFE_PART = /^[A-Za-z0-9_.-]+$/;

function hasShapePart(d: Description, shape: Shape, part: string): boolean {
  if (!SAFE_PART.test(part)) return false;
  if (shape.members?.some((m) => m.name === part)) return true;
  if (shape.values?.some((v) => v.name === part)) return true;
  if (part.includes('.')) {
    let current: Shape | undefined = shape;
    for (const segment of part.split('.')) {
      if (!current) return false;
      const member: Member | undefined = current.members?.find((m) => m.name === segment);
      if (!member) return false;
      current = d.shapes[member.target];
      if (current?.kind === 'list') current = d.shapes[current.members[0]?.target ?? ''];
      else if (current?.kind === 'map') current = d.shapes[current.members.find((m) => m.name === 'value')?.target ?? ''];
    }
    return true;
  }
  return false;
}

/**
 * Where a doc link's target lives on this site. `ref` is the absolute id
 * Crucible puts in `data-crucible-ref`: the service, an operation, a
 * resource, a shape, or a member or enum value as `shape$member`; `opId`
 * is `data-crucible-operation`, naming the operation whose input or output
 * the member belongs to. Undefined for a target without a page.
 */
export function refUrl(d: Description, ref: string, opId?: string): string | undefined {
  if (ref === d.service.id) return `${API_BASE}/`;
  const op = d.operations[ref];
  if (op) return operationUrl(op);
  const resource = d.resources[ref];
  if (resource) return resourceUrl(resource);

  const parts = ref.split('$');
  if (parts.length > 2) return undefined;
  const [shapeId, part] = parts;
  const shape = d.shapes[shapeId];
  if (!shape) return undefined;
  if (part !== undefined && !hasShapePart(d, shape, part)) return undefined;

  const named = opId ? d.operations[opId] : undefined;
  const owner =
    named && (named.input === shapeId || named.output === shapeId)
      ? { op: named, side: named.output === shapeId ? ('response' as const) : ('request' as const) }
      : ioOwners(d).get(shapeId);
  if (owner) return `${operationUrl(owner.op)}#${part ? fieldId(owner.side, part) : owner.side}`;
  if (!hasPage(d, shape)) return undefined;
  return part ? `${shapeUrl(shape)}#${fieldId('m', part)}` : shapeUrl(shape);
}

const REF = /<a data-crucible-ref="([^"]*)"(?: data-crucible-operation="([^"]*)")?>([\s\S]*?)<\/a>/g;

function unescapeAttribute(value: string): string {
  return value
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

function escapeAttribute(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Crucible renders a doc link (`[CreateApiKey]` in the model) as an anchor
 * with no address, carrying its target's id for the reader to map. Give the
 * ones with a page here their URL, and reduce the rest to their text. The
 * html is Crucible's sanitized output, and this adds only anchors to site
 * paths.
 */
export function linkProse(d: Description, html: string): string {
  return html.replace(REF, (_, ref: string, op: string | undefined, inner: string) => {
    const url = refUrl(d, unescapeAttribute(ref), op && unescapeAttribute(op));
    if (!url) return inner;
    // A bare name reads as code; a link with its own words stays prose.
    const label = /^[A-Za-z_][\w.$]*$/.test(inner) ? `<code>${inner}</code>` : inner;
    return `<a href="${escapeAttribute(url)}">${label}</a>`;
  });
}

// ── Grouping ────────────────────────────────────────────────────────────

export interface Group {
  /** Unique across the tree: the resource's name, or `account`. */
  slug: string;
  title: string;
  /** Absent for the operations that belong to no resource. */
  resource?: Resource;
  operations: Operation[];
  children: Group[];
}

/** "GraphBackupSchedule" -> "Graph backup schedule". */
export function humanize(name: string): string {
  const words = kebab(name)
    .split('-')
    .map((w) => (ACRONYMS.has(w) ? w.toUpperCase() : w));
  return [words[0].charAt(0).toUpperCase() + words[0].slice(1), ...words.slice(1)].join(' ');
}

const ACRONYMS = new Set(['api', 'mfa', 'id', 'url']);

const groupCache = new WeakMap<Description, Group[]>();

/**
 * Operations grouped as Crucible's `navigation` orders them: resources in
 * the model's tree order, each with its lifecycle first and then its other
 * operations. What this site adds is where a group sits: a root resource's
 * children are listed beside it rather than under it - every Leyline
 * resource lives in an organization, and nesting all of them one level
 * deeper says nothing - and an operation bound to several resources is
 * listed under its first, since each operation has one page and one place
 * in the sidebar. Operations on no resource close the list.
 */
export function groups(d: Description): Group[] {
  const cached = groupCache.get(d);
  if (cached) return cached;
  const placed = new Set<string>();
  const out: Group[] = [];
  // The group open at each depth, so the next deeper one nests under it.
  const open: Group[] = [];
  for (const entry of d.navigation) {
    const resource = entry.resource ? d.resources[entry.resource] : undefined;
    if (entry.resource && !resource) continue;
    const operations = entry.operations
      .map((id) => d.operations[id])
      .filter((op): op is Operation => !!op && !placed.has(op.id));
    operations.forEach((op) => placed.add(op.id));
    const group: Group = resource
      ? { slug: kebab(resource.name), title: humanize(resource.name), resource, operations, children: [] }
      : { slug: 'account', title: 'Account and billing', operations, children: [] };
    const depth = Math.max(entry.level - 1, 0);
    const parent = depth > 0 ? open[depth - 1] : undefined;
    (parent ? parent.children : out).push(group);
    open[depth] = group;
    open.length = depth + 1;
  }
  groupCache.set(d, out);
  return out;
}

/** Every group, depth first, with its depth. */
export function flatGroups(list: Group[], depth = 0): { group: Group; depth: number }[] {
  return list.flatMap((group) => [{ group, depth }, ...flatGroups(group.children, depth + 1)]);
}

// ── Types as a reader sees them ─────────────────────────────────────────

export interface TypeRef {
  label: string;
  href?: string;
}

/** What to print in a "Type" column: `GraphSummary[]`, `string`, `Map<string, X>`. */
export function typeRef(d: Description, target: string): TypeRef {
  const shape = d.shapes[target];
  // A resource's identifier or property may name a type no operation
  // reaches, which the description leaves out.
  if (!shape) return { label: target.split('#')[1] ?? target };
  if (shape.kind === 'list') {
    const inner = typeRef(d, shape.members[0]?.target ?? '');
    return { label: `${inner.label}[]`, href: inner.href };
  }
  if (shape.kind === 'map') {
    const value = shape.members.find((m) => m.name === 'value');
    const inner = value ? typeRef(d, value.target) : { label: 'unknown' };
    return { label: `Map<string, ${inner.label}>`, href: inner.href };
  }
  if (hasPage(d, shape)) return { label: shape.name, href: shapeUrl(shape) };
  if (shape.kind === 'enum' || shape.kind === 'intEnum') return { label: shape.name };
  return { label: scalarName(shape.kind) };
}

/**
 * The structure or union a field holds, seen through a list or a map, when
 * it has fields of its own to show: `KeySpec`, `GraphSummary[]`'s items.
 * Undefined for scalars, enums and empty structures.
 */
export function nestedShape(d: Description, target: string): { shape: Shape; via: 'list' | 'map' | null } | undefined {
  let shape = d.shapes[target];
  let via: 'list' | 'map' | null = null;
  if (shape?.kind === 'list') {
    shape = d.shapes[shape.members[0]?.target ?? ''];
    via = 'list';
  } else if (shape?.kind === 'map') {
    shape = d.shapes[shape.members.find((m) => m.name === 'value')?.target ?? ''];
    via = 'map';
  }
  if (!shape || (shape.kind !== 'structure' && shape.kind !== 'union') || shape.members.length === 0) return undefined;
  return { shape, via };
}

function scalarName(kind: string): string {
  switch (kind) {
    case 'long':
    case 'integer':
    case 'short':
    case 'byte':
    case 'bigInteger':
      return 'integer';
    case 'float':
    case 'double':
    case 'bigDecimal':
      return 'number';
    case 'blob':
      return 'bytes';
    case 'document':
      return 'JSON';
    case 'unit':
      return 'unit';
    default:
      return kind;
  }
}

/**
 * The limits worth reading beside a field's type: `1–128 chars`, `≥ 1`,
 * `default 50`. A pattern is left out: a regex is noise in a list a reader
 * scans, so it is shown where a value can be tested against it (`fieldRules`).
 */
export function constraintPhrases(d: Description, m: Member): string[] {
  const out: string[] = [];
  const c = m.constraints ?? d.shapes[m.target]?.constraints;
  const target = d.shapes[m.target];
  const unit = target?.kind === 'list' || target?.kind === 'map' ? 'items' : 'chars';
  if (c?.length) {
    const { min, max } = c.length;
    if (min != null && max != null) out.push(min === max ? `exactly ${min} ${unit}` : `${min}–${max} ${unit}`);
    else if (min != null) out.push(`≥ ${min} ${unit}`);
    else if (max != null) out.push(`≤ ${max} ${unit}`);
  }
  if (c?.range) {
    const { min, max } = c.range;
    if (min != null && max != null) out.push(`${min}–${max}`);
    else if (min != null) out.push(`≥ ${min}`);
    else if (max != null) out.push(`≤ ${max}`);
  }
  if (c?.uniqueItems) out.push('unique');
  if (m.default != null) out.push(`default ${JSON.stringify(m.default)}`);
  return out;
}

const INTEGER_KINDS = new Set(['byte', 'short', 'integer', 'long', 'bigInteger']);
const NUMBER_KINDS = new Set(['float', 'double', 'bigDecimal']);
const INTEGER_BOUNDS: Record<string, [string, string]> = {
  byte: ['-128', '127'],
  short: ['-32768', '32767'],
  integer: ['-2147483648', '2147483647'],
  long: ['-9223372036854775808', '9223372036854775807'],
};

/**
 * The constraints a reader can test a value against in the browser: a
 * string's length and pattern, a number's range. Undefined for a field
 * with nothing to test (or a list's item count, which a text box can't
 * hold).
 */
export function fieldRules(d: Description, m: Member): FieldRules | undefined {
  const target = d.shapes[m.target];
  if (!target) return undefined;
  const c = m.constraints ?? target.constraints;
  if (target.kind === 'string') {
    if (!c?.length && !c?.pattern) return undefined;
    return { kind: 'string', length: c.length ?? undefined, pattern: c.pattern ?? undefined };
  }
  const kind = INTEGER_KINDS.has(target.kind) ? 'integer' : NUMBER_KINDS.has(target.kind) ? 'number' : undefined;
  if (!kind || !c?.range) return undefined;
  const native = INTEGER_BOUNDS[target.kind];
  return { kind, range: {
    min: native && (c.range.min == null || BigInt(c.range.min) < BigInt(native[0])) ? native[0] : c.range.min,
    max: native && (c.range.max == null || BigInt(c.range.max) > BigInt(native[1])) ? native[1] : c.range.max,
  } };
}


// ── Snippets ────────────────────────────────────────────────────────────

export interface Snippet {
  lang: string;
  label: string;
  code: string;
}

/**
 * How to call an operation, in the order a reader meets it: over HTTP
 * first, since that is the contract and no visitor's language is known,
 * then each SDK's complete program, by its language's name. All of it is
 * generated by Crucible from the code each SDK declares. `pages` is the
 * same for paging through a paginated operation's results. `http` and
 * `sdks` are empty for an operation a third party calls (`sender`), which
 * no SDK exposes.
 */
/** The example tabs that are no SDK's: the command, and the body it sends. */
export const HTTP_LABEL = 'cURL';
export const JSON_LABEL = 'JSON';

/**
 * Every name an example tab can have, in tab order: what a link's `?lang=`
 * may choose. A name outside it is no language of this reference.
 */
export function exampleLanguages(s: Sdks): string[] {
  return [...new Set([HTTP_LABEL, JSON_LABEL, ...sdkList(s).map((sdk) => sdk.guide.language)])];
}

export function snippets(s: Sdks, op: Operation): { http: Snippet[]; sdks: Snippet[]; pages: Snippet[] } {
  const http = s.http.operations[op.id];
  const sdks: Snippet[] = [];
  const pages: Snippet[] = [];
  for (const sdk of sdkList(s)) {
    const entry = sdk.operations[op.id];
    if (!entry) continue;
    // The language's name and code fence are the guide's, as Crucible's
    // generator for it spells them.
    const { language: label, fence: lang } = sdk.guide;
    sdks.push({ lang, label, code: entry.snippet.trimEnd() });
    if (entry.paginatedSnippet) pages.push({ lang, label, code: entry.paginatedSnippet.trimEnd() });
  }
  return { http: http ? [{ lang: 'bash', label: HTTP_LABEL, code: http.snippet.trimEnd() }] : [], sdks, pages };
}

/**
 * The SDKs by their language's name, A to Z: with many languages, the
 * order a reader can predict. An SDK's key in the SDK file breaks a tie.
 */
export function sdkList(s: Sdks) {
  return Object.values(s.sdks).sort(
    (a, b) => a.guide.language.localeCompare(b.guide.language, 'en', { sensitivity: 'base' }) || a.name.localeCompare(b.name),
  );
}
