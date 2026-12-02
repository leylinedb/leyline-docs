import { Fragment, type ReactNode } from 'react';
import type { Description, History, Member, Notes, Operation } from '@/lib/api/describe';
import { API_BASE, CHANGELOG_URL, constraintPhrases, fieldId, fieldRules, linkProse, nestedShape, operationUrl, releaseAnchor, typeRef } from '@/lib/api/reference';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { documentSections } from '@/lib/api/outline';
import { MethodBadge } from './badges';
import { NestedFields } from './nested-fields';
import { FieldTester } from './field-tester';
import { ReferenceList } from './reference-list';

export { Code, CodeTabs, type Snippet } from './code';

/** Explanations use a reading scale, including inside field lists. */
export const SMALL_PROSE = cn(
  'max-w-[70ch] text-base leading-[1.7] text-muted-foreground',
  '[&_p]:mb-1.5 [&_p:last-child]:mb-0',
  '[&_code]:rounded [&_code]:bg-muted [&_code]:px-1 [&_code]:py-px [&_code]:text-[0.92em] [&_code]:text-foreground',
  '[&_a]:text-foreground [&_a]:underline [&_a]:decoration-foreground/35 [&_a]:underline-offset-4 [&_a:hover]:text-foreground [&_a:hover]:decoration-hot [&_a:hover]:decoration-2',
);

/**
 * Crucible's sanitized HTML, with its doc links given this site's URLs.
 * `lead` is the sentence already shown as the page description: when the
 * prose opens with a paragraph that says only that, the paragraph is
 * dropped rather than printed twice.
 */
export function Prose({ d, html, className, lead, outline = false }: { d: Description; html: string; className?: string; lead?: string; outline?: boolean }) {
  let body = html;
  const first = lead ? body.match(/^<p>([\s\S]*?)<\/p>\s*/) : null;
  // The lead is Crucible's summary, the first sentence: a paragraph that
  // is that one sentence says nothing more.
  if (first && plainText(first[1]) === lead) {
    body = body.slice(first[0].length);
  }
  if (!body) return null;
  return <div className={className} dangerouslySetInnerHTML={{ __html: linkProse(d, outline ? documentSections(body).html : body) }} />;
}

/** Sanitized HTML as the text a reader sees, on one line. */
function plainText(html: string): string {
  return html
    .replace(/<[^>]+>/g, '')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

/** `/v1/organizations/{organizationId}` with the labels set apart. */
export function Path({ uri }: { uri: string }) {
  return (
    <code className="api-path font-mono">
      {uri.split(/(?=\/)/).map((segment, i) => <Fragment key={i}><span className="api-path-segment">
        {segment.split(/(\{[^}]+\})/g).map((part, j) => part.startsWith('{') ? <span key={j} className="text-muted-foreground">{part}</span> : part)}
      </span><wbr /></Fragment>)}
    </code>
  );
}

export function Endpoint({ method, uri }: { method: string; uri: string }) {
  return (
    <div className="api-endpoint not-prose">
      <MethodBadge method={method} />
      <Path uri={uri} />
    </div>
  );
}

/**
 * A flag on a page or a field: quiet by default; `cool` for structure,
 * `live` for what is in effect, `failure` for a warning or a failure.
 */
export function Chip({ children, tone = 'quiet' }: { children: ReactNode; tone?: 'quiet' | 'live' | 'cool' | 'failure' }) {
  return <Badge variant={tone === 'quiet' ? 'outline' : tone === 'failure' ? 'destructive' : tone}>{children}</Badge>;
}

function ReleaseLink({ name }: { name: string }) {
  return (
    <a href={`${CHANGELOG_URL}#${releaseAnchor(name)}`} className="hover:text-foreground">
      {name}
    </a>
  );
}

/**
 * When an element joined the API and the releases that changed it, from
 * Crucible's release history. An element the oldest supported release
 * already has is dated by the model's own `since`, if any.
 */
export function NoteChips({ notes, internal, history }: { notes: Notes; internal?: boolean; history?: History }) {
  return (
    <>
      {notes.deprecated ? <Chip tone="failure">Deprecated{notes.deprecated.since ? ` since ${notes.deprecated.since}` : ''}</Chip> : null}
      {notes.unstable ? <Chip>Unstable</Chip> : null}
      {history?.added ? (
        <Chip>
          Added in <ReleaseLink name={history.added} />
        </Chip>
      ) : notes.since ? (
        <Chip>Since {notes.since}</Chip>
      ) : null}
      {history?.changed.map((name) => (
        <Chip key={name} tone="cool">
          Changed in <ReleaseLink name={name} />
        </Chip>
      ))}
      {internal ? <Chip tone="cool">Internal</Chip> : null}
    </>
  );
}

/** A field's type and limits, and a way to test a value against them. */
function FieldType({ label, href, limits }: { label: string; href?: string; limits: string[] }) {
  return (
    <span className="font-mono text-[0.8125rem] text-faint">
      {href ? (
        <a href={href} className="ref-link">
          {label}
        </a>
      ) : (
        label
      )}
      {limits.length ? ` · ${limits.join(', ')}` : null}
    </span>
  );
}

/** How deep fields expand inline; past it, the type's own page has the rest. */
const NEST_DEPTH = 3;

function nestedLabel(count: number, kind: string, via: 'list' | 'map' | null): string {
  const noun = kind === 'union' ? (count === 1 ? 'variant' : 'variants') : count === 1 ? 'field' : 'fields';
  const of = via === 'list' ? ' of each item' : via === 'map' ? ' of each value' : '';
  return `${count} ${noun}${of}${kind === 'union' ? ' (one of)' : ''}`;
}

/**
 * Members as rows of a field card: on the left what the field is (name,
 * type, required), on the right what it means. A field that holds an
 * object folds its own fields under its description, to `NEST_DEPTH`.
 * `wire` swaps the model name for the name a member travels under (a header
 * or query parameter). `anchor` prefixes each field's id, which is where a
 * doc link to the member lands.
 */
export function Members({
  d,
  members,
  wire,
  anchor = 'm',
  idempotencyToken,
  depth = 0,
  seen = [],
  path = '',
  variants = false,
}: {
  d: Description;
  members: Member[];
  wire?: Map<string, string>;
  anchor?: Parameters<typeof fieldId>[0];
  /** The member that makes a retry a replay; it links to where that is explained. */
  idempotencyToken?: string | null;
  depth?: number;
  /** Shapes already open above this list, so a recursive type stops. */
  seen?: string[];
  path?: string;
  variants?: boolean;
}) {
  if (members.length === 0) return null;
  return (
    <div className="api-members">
      {members.map((m) => {
        const ref = typeRef(d, m.target);
        const nested = depth < NEST_DEPTH ? nestedShape(d, m.target) : undefined;
        const expand = nested && !seen.includes(nested.shape.id) ? nested : undefined;
        const name = wire?.get(m.name) ?? m.wireName;
        const rules = fieldRules(d, m);
        const id = path ? `${path}.${m.name}` : m.name;
        return (
          <div
            key={m.name}
            id={fieldId(anchor, id)}
            className="api-field scroll-mt-28 target:bg-on-fill/60 dark:target:bg-live/10"
          >
            <div className="api-field-heading">
              <code className="font-mono font-semibold wrap-anywhere text-foreground">{name}</code>
              <span className="api-requirement">{variants ? 'Variant' : m.required ? 'Required' : 'Optional'}</span>
            </div>
            <div className="api-field-type">
                <FieldType label={ref.label} href={ref.href} limits={constraintPhrases(d, m)} />
                {rules ? <FieldTester name={name} rules={rules} /> : null}
            </div>
              <div className="api-field-notes flex flex-wrap items-center gap-1.5 empty:hidden">
                {m.name === idempotencyToken ? (
                  <a href={`${API_BASE}/#idempotency`} className="ref-link text-xs">
                    idempotency token
                  </a>
                ) : null}
                {m.sensitive ? <Chip>Sensitive</Chip> : null}
                <NoteChips notes={m.notes} history={m.history} />
              </div>
            <div className="api-field-prose min-w-0">
              <Prose d={d} html={m.documentation.html} className={SMALL_PROSE} />
              {expand ? (
                <NestedFields label={nestedLabel(expand.shape.members.length, expand.shape.kind, expand.via)}>
                  <Members
                    d={d}
                    members={expand.shape.members}
                    anchor={anchor}
                    depth={depth + 1}
                    seen={[...seen, expand.shape.id]}
                    path={id}
                    variants={expand.shape.kind === 'union'}
                  />
                </NestedFields>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/**
 * A card of fields under one heading: where they travel ("Path parameters",
 * "Body"), with a note beside it (a media type).
 */
export function FieldCard({ title, meta, children }: { title?: ReactNode; meta?: ReactNode; children: ReactNode }) {
  return (
    <section className="api-field-group not-prose @container min-w-0">
      {title ? (
        <header className="api-group-heading">
          <h3>{title}</h3>
          {meta ? <span className="font-mono text-xs text-faint">{meta}</span> : null}
        </header>
      ) : null}
      <div className="api-field-list">{children}</div>
    </section>
  );
}

/** A small uppercase label over a group of fields: "Path parameters", "Body". */
export function GroupLabel({ children }: { children: ReactNode }) {
  return (
    <h3 className="not-prose mt-6 mb-2 text-xs font-semibold tracking-[0.14em] text-faint uppercase first:mt-0">{children}</h3>
  );
}

/** A bordered list of links, one row each: operations, types, resources. */
export function LinkList({ children }: { children: ReactNode }) {
  return <ReferenceList>{children}</ReferenceList>;
}

export function LinkRow({ href, lead, name, note }: { href: string; lead?: ReactNode; name: string; note?: ReactNode }) {
  return (
    <li>
      <a href={href} data-plate-item className={cn('group/row grid min-w-0 items-baseline gap-x-3 gap-y-1 rounded-md border border-transparent px-3 py-3 outline-none transition-colors duration-100 hover:text-foreground focus-visible:text-foreground motion-reduce:transition-none', lead ? 'grid-cols-[auto_minmax(0,1fr)] @min-[44rem]:grid-cols-[auto_minmax(13rem,0.8fr)_minmax(0,1fr)]' : 'grid-cols-1 @min-[44rem]:grid-cols-[minmax(13rem,0.8fr)_minmax(0,1fr)]')}>
        {lead}
        <code className="min-w-0 font-mono text-sm font-medium wrap-anywhere text-muted-foreground group-hover/row:text-foreground group-focus-visible/row:text-foreground">{name}</code>
        {note ? <span className={cn('min-w-0 text-sm leading-relaxed text-faint', lead && 'col-start-2 @min-[44rem]:col-start-3')}>{note}</span> : null}
      </a>
    </li>
  );
}

/** An operation as a list row: its method, its name, and a note (by default its first sentence). */
export function OperationRow({ op, note }: { op: Operation; note?: ReactNode }) {
  return (
    <LinkRow
      href={operationUrl(op)}
      lead={<MethodBadge method={op.method} />}
      name={op.name}
      note={note ?? op.summary}
    />
  );
}

/** A section heading on a reference page, with its own anchor. */
export function SectionTitle({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="not-prose mt-10 mb-4 scroll-mt-28 text-lg font-semibold tracking-tight text-foreground">
      {children}
    </h2>
  );
}
