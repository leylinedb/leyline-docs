import type { ReactNode } from 'react';
import { Callout } from 'fumadocs-ui/components/callout';
import { sdks, type Binding, type Description, type Member, type Operation } from '@/lib/api/describe';
import { shapeUrl, snippets } from '@/lib/api/reference';
import { Chip, Code, CodeTabs, Endpoint, FieldCard, Members, NoteChips, Prose, SMALL_PROSE } from './parts';
import { MethodBadge, StatusBadge } from './badges';
import { Fold } from './fold';
import { ExampleFold } from './example-fold';
import { OperationLayout } from './operation-layout';

/** A binding's members, split by where on the wire each one travels. */
function Bound({
  d,
  members,
  binding,
  side,
  idempotencyToken,
}: {
  d: Description;
  members: Member[];
  binding: Binding;
  side: 'request' | 'response';
  idempotencyToken?: string | null;
}) {
  const pick = (names: string[]) => names.map((n) => members.find((m) => m.name === n)).filter((m): m is Member => !!m);
  const labels = pick(binding.labels);
  const query = pick(binding.query.map((q) => q.member));
  const headers = pick(binding.headers.map((h) => h.member));
  const body = pick(binding.body);
  const payload = binding.payload ? pick([binding.payload.member]) : [];
  const queryNames = new Map(binding.query.map((q) => [q.member, q.name]));
  const headerNames = new Map(binding.headers.map((h) => [h.member, h.name]));

  if (!labels.length && !query.length && !headers.length && !body.length && !payload.length) {
    return <p className="text-sm text-faint">{side === 'request' ? 'No parameters.' : 'No body.'}</p>;
  }
  return (
    <div className="flex flex-col gap-4">
      {labels.length ? (
        <FieldCard title="Path parameters">
          <Members d={d} members={labels} anchor={side} />
        </FieldCard>
      ) : null}
      {query.length ? (
        <FieldCard title="Query parameters">
          <Members d={d} members={query} wire={queryNames} anchor={side} idempotencyToken={idempotencyToken} />
        </FieldCard>
      ) : null}
      {headers.length ? (
        <FieldCard title="Headers">
          <Members d={d} members={headers} wire={headerNames} anchor={side} idempotencyToken={idempotencyToken} />
        </FieldCard>
      ) : null}
      {body.length ? (
        <FieldCard title="Body" meta="application/json">
          <Members d={d} members={body} anchor={side} idempotencyToken={idempotencyToken} />
        </FieldCard>
      ) : null}
      {payload.length ? (
        <FieldCard title="Body" meta={`${binding.payload?.mediaType ?? 'application/octet-stream'}, raw bytes`}>
          <Members d={d} members={payload} anchor={side} />
        </FieldCard>
      ) : null}
    </div>
  );
}

/**
 * Errors as a card of rows on one shared grid: status, the error's name
 * (the column as wide as the longest, so no name breaks), then what it
 * means, with any retry advice at its end. A narrow card stacks each row.
 */
function Errors({ d, op }: { d: Description; op: Operation }) {
  const rows = op.errors
    .map((id) => d.shapes[id])
    .filter((s) => s?.error)
    .sort((a, b) => a.error!.status - b.error!.status || a.name.localeCompare(b.name));
  return (
    <FieldCard>
      <div className="grid divide-y @2xl:grid-cols-[auto_auto_minmax(0,1fr)]">
        {rows.map((s) => (
          <div
            key={s.id}
            className="grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-3 gap-y-1 px-4 py-3 @2xl:col-span-3 @2xl:grid-cols-subgrid @2xl:gap-x-5"
          >
            <StatusBadge status={s.error!.status} />
            <a
              href={shapeUrl(s)}
              className="font-mono text-sm font-semibold wrap-anywhere text-foreground hover:text-foreground @2xl:whitespace-nowrap"
            >
              {s.name}
            </a>
            <p className="col-span-2 text-sm leading-relaxed text-muted-foreground @2xl:col-span-1">
              {s.documentation.text.split(/\n\s*\n/)[0]}
              {s.error!.retryable ? (
                <span className="ml-2 inline-flex align-middle">
                  <Chip>{s.error!.retryable.throttling ? 'Retry with backoff' : 'Retryable'}</Chip>
                </span>
              ) : null}
            </p>
          </div>
        ))}
      </div>
    </FieldCard>
  );
}

const json = (value: unknown) => JSON.stringify(value, null, 2);

/** A small label over a block in the examples view. */
function SideLabel({ children }: { children: ReactNode }) {
  return <p className="mb-2 text-xs font-semibold tracking-[0.14em] text-faint uppercase">{children}</p>;
}

/** One concrete request/response example (or the model-generated sample) in its own card. */
async function ExampleScenario({
  d,
  title,
  status,
  errorCode,
  documentation,
  method,
  uri,
  requestBody,
  responseBody,
  badge,
  note,
  collapsible = false,
  defaultOpen = true,
}: {
  d: Description;
  title: string;
  status: number;
  errorCode?: string;
  documentation?: string;
  method?: string;
  uri?: string;
  requestBody?: unknown;
  responseBody?: unknown;
  badge?: ReactNode;
  note?: ReactNode;
  collapsible?: boolean;
  defaultOpen?: boolean;
}) {
  const hasRequest = requestBody != null;
  const hasResponse = responseBody != null;
  const header = (
    <>
      <span className="inline-flex flex-wrap items-center gap-2">
        <h3 className="text-sm font-medium text-foreground">{title}</h3>
        {badge}
      </span>
      {errorCode ? (
        <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          Answers <StatusBadge status={status} />{' '}
          <code className="font-mono text-foreground">{errorCode}</code>
        </span>
      ) : (
        <StatusBadge status={status} />
      )}
    </>
  );
  const body = (
    <>
      {note ? <p className="text-xs leading-relaxed text-faint">{note}</p> : null}
      {documentation ? <Prose d={d} html={documentation} className={SMALL_PROSE} /> : null}
      {method && uri ? (
        <p className="flex flex-wrap items-center gap-2 rounded-lg border bg-background/60 px-3 py-2 font-mono text-xs leading-relaxed text-muted-foreground">
          <MethodBadge method={method} plain className="w-auto justify-start" />
          <span className="min-w-0 break-all">{uri}</span>
        </p>
      ) : null}
      {hasRequest || hasResponse ? (
        <div className="grid gap-3">
          {hasRequest ? (
            <div className="min-w-0">
              <SideLabel>Request body</SideLabel>
              <Code code={json(requestBody)} lang="json" />
            </div>
          ) : null}
          {hasResponse ? (
            <div className="min-w-0">
              <SideLabel>{errorCode ? 'Error body' : 'Response body'}</SideLabel>
              <Code code={json(responseBody)} lang="json" />
            </div>
          ) : null}
        </div>
      ) : null}
    </>
  );
  if (collapsible) {
    return (
      <ExampleFold defaultOpen={defaultOpen} header={header}>
        {body}
      </ExampleFold>
    );
  }
  return (
    <div className="@container flex flex-col gap-3 rounded-xl border bg-card/35 p-4">
      <header className="flex flex-wrap items-center justify-between gap-2">{header}</header>
      {body}
    </div>
  );
}

export function OperationView({ d, op }: { d: Description; op: Operation }) {
  const input = op.input ? d.shapes[op.input] : undefined;
  const output = op.output ? d.shapes[op.output] : undefined;
  const calls = snippets(sdks(), op);
  const codeSnippets = [...calls.http, ...calls.sdks];
  const hasExamples = op.examples.length > 0 || op.sample?.input?.body != null || op.sample?.output?.body != null;
  const generatedNote =
    op.examples.length === 0
      ? op.sample?.fallbacks.length
        ? `Values generated from the model's types and constraints (placeholders: ${op.sample.fallbacks.map((f) => f.path).join(', ')}). Replace before sending.`
        : "Values generated from the model's types and constraints. Replace placeholder values before sending."
      : null;

  return (
    <OperationLayout
      intro={
        <>
          <Endpoint method={op.method} uri={op.uri} />
          {/* Only what sets this operation apart. A bearer token is every
            operation's (the overview says so), the resource is the
            breadcrumb, a GET is read-only, and pagination has its own
            callout below. */}
          <div className="not-prose mt-3 flex flex-wrap gap-1.5 empty:hidden">
            {op.sender ? (
              <Chip tone="cool">Called by {op.sender.name}</Chip>
            ) : op.auth.length ? null : (
              <Chip tone="cool">No credential</Chip>
            )}
            <NoteChips notes={op.notes} internal={op.internal} history={op.history} />
          </div>

          <Prose d={d} html={op.documentation.html} className="api-introduction mt-5" lead={op.summary} outline />

          {op.sender ? (
            <Callout title={`Called by ${op.sender.name}`}>
              {op.sender.name} calls this operation and signs each request; the signature travels in the{' '}
              <code>{op.sender.header}</code> header. It takes no bearer token, and no SDK exposes it.
            </Callout>
          ) : null}

          {op.requirementDocumentation?.length ? (
            <Callout title="Permissions">
              {op.requirementDocumentation.map((doc, i) => (
                <Prose key={i} d={d} html={doc.html} />
              ))}
            </Callout>
          ) : null}

          {op.pagination ? (
            <Callout title="Paginated">
              Pass <code>{op.pagination.outputToken}</code> from a response back as{' '}
              <code>{op.pagination.inputToken}</code> until a response omits it. A short page does not mean the last
              page.
              {op.pagination.pageSize ? (
                <>
                  {' '}
                  <code>{op.pagination.pageSize}</code> caps a page; the SDKs&apos; paginators follow the token for you.
                </>
              ) : null}
            </Callout>
          ) : null}

        </>
      }
      main={
        <>
          <div>
            <Fold id="request" title="Request">
              <Bound
                d={d}
                members={input?.members ?? []}
                binding={op.request}
                side="request"
                idempotencyToken={op.idempotencyToken}
              />
            </Fold>
            <Fold
              id="response"
              title="Response"
              meta={
                <>
                  <span>Returns</span>
                  <StatusBadge status={op.status} />
                </>
              }
            >
              <Bound d={d} members={output?.members ?? []} binding={op.response} side="response" />
            </Fold>
            <Fold id="errors" title="Errors">
              <Errors d={d} op={op} />
            </Fold>
          </div>

        </>
      }
      side={
        hasExamples ? (
          <>
            <h2 id="examples" className="sr-only scroll-mt-28">Examples</h2>
            {op.examples.length > 0 ? (
              <div className="flex flex-col gap-3">
                {op.examples.map((ex, i) => (
                  <ExampleScenario
                    key={ex.title}
                    d={d}
                    title={ex.title}
                    status={ex.error ? ex.error.status : op.status}
                    errorCode={ex.error?.wireCode}
                    documentation={ex.documentation.html}
                    method={ex.input?.method}
                    uri={ex.input?.uri}
                    requestBody={ex.input?.body}
                    responseBody={ex.error ? ex.error.message.body : ex.output?.body}
                    collapsible={op.examples.length > 1}
                    defaultOpen={i === 0}
                  />
                ))}
              </div>
            ) : (
              <ExampleScenario
                d={d}
                title="Sample payload"
                badge={<Chip>Generated</Chip>}
                note={generatedNote}
                status={op.status}
                requestBody={op.sample?.input?.body}
                responseBody={op.sample?.output?.body}
              />
            )}
          </>
        ) : undefined
      }
      code={
        codeSnippets.length ? (
          <>
            <h2 id="code" className="sr-only scroll-mt-28">Code</h2>
            <CodeTabs snippets={codeSnippets} />
            {calls.pages.length ? (
              <div>
                <SideLabel>Every page</SideLabel>
                <CodeTabs snippets={calls.pages} />
              </div>
            ) : null}
          </>
        ) : undefined
      }
    />
  );
}
