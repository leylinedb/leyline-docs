import { referenceVersion, sdks, type Description } from '@/lib/api/describe';
import { packageLabel, sdkUrl } from '@/lib/sdk/reference';
import { API_BASE, CHANGELOG_URL, flatGroups, groups, OPENAPI_URL, resourceUrl, sdkList, shapeUrl } from '@/lib/api/reference';
import { Chip, Code, LinkList, LinkRow, OperationRow, Prose, SectionTitle } from './parts';
import { StatusBadge } from './badges';

export function OverviewView({ d }: { d: Description }) {
  const ancestry: string[] = [];
  const described = sdks();
  const endpoint = sdkList(described).find((s) => s.endpoint)?.endpoint;
  const errors = d.service.errors.map((id) => d.shapes[id]).filter((s) => s?.error);
  const retryable = errors.filter((s) => s.error!.retryable);
  const idempotent = Object.values(d.operations).filter((op) => op.idempotencyToken);
  const tokenNames = [...new Set(idempotent.map((op) => op.idempotencyToken!))].map((name, i) => (
    <span key={name}>
      {i ? ' or ' : 'a '}
      <code>{name}</code>
    </span>
  ));
  return (
    <div>
      <div className="not-prose flex flex-wrap gap-1.5">
        <Chip>
          Version{' '}
          <a href={CHANGELOG_URL} className="hover:text-foreground">
            {d.service.version}
          </a>
        </Chip>
        <Chip>JSON over HTTPS</Chip>
        <Chip>Bearer token</Chip>
        <Chip>Reference {referenceVersion()}</Chip>
      </div>

      <Prose d={d} html={d.service.documentation.html} className="api-introduction mt-5" lead={d.service.summary} outline />

      {endpoint ? (
        <>
          <SectionTitle id="endpoint">Endpoint</SectionTitle>
          <Code code={endpoint} lang="text" />
        </>
      ) : null}

      <SectionTitle id="sdks">SDKs</SectionTitle>
      <p>
        The SDKs are generated from the same model as this reference and released with it. Each has its own pages:
        how to install it, then every operation in its own names and types. Every operation page here also shows a
        complete program calling it in each. They name the release they were built for, retry what is safe to retry,
        and follow page tokens for you.
      </p>
      <LinkList>
        {sdkList(described).map((sdk) => (
          <LinkRow key={sdk.name} href={sdkUrl(sdk)} name={sdk.guide.language} note={packageLabel(sdk)} />
        ))}
      </LinkList>

      <SectionTitle id="idempotency">Retries and idempotency</SectionTitle>
      <p>
        {idempotent.length} operations that create or change something take {tokenNames}. Send a request again with the
        same token and the same input while its receipt is retained to avoid repeating the mutation. A replay can return
        the resource's current state; it does not promise the original response. After the receipt expires, the request
        can act again. The SDKs generate a token when you leave it out. Over raw HTTP, make one per
        logical request (a UUID will do) and reuse it only to retry that request.
      </p>
      {retryable.length ? (
        <LinkList>
          {retryable.map((s) => (
            <LinkRow
              key={s.id}
              href={shapeUrl(s)}
              lead={<StatusBadge status={s.error!.status} />}
              name={s.name}
              note={
                s.error!.retryable!.throttling
                  ? 'Wait, then retry with backoff.'
                  : 'Retry a write with the same token: the first try may have taken effect.'
              }
            />
          ))}
        </LinkList>
      ) : null}

      <SectionTitle id="agents">For agents</SectionTitle>
      <p>
        The whole reference is also Markdown, one page per operation and type, indexed by{' '}
        <a href={`${API_BASE}/llms.txt`}>llms.txt</a>; <a href={`${API_BASE}/llms-full.txt`}>llms-full.txt</a> is every page
        in one file. <a href={`${API_BASE}/describe.json`}>describe.json</a> is the reference as data, and{' '}
        <a href={OPENAPI_URL} download>openapi.json</a> the same API as an OpenAPI 3.1 document.
      </p>

      <SectionTitle id="errors">Errors every operation can return</SectionTitle>
      <LinkList>
        {errors.map((s) => (
          <LinkRow key={s.id} href={shapeUrl(s)} lead={<StatusBadge status={s.error!.status} />} name={s.name} />
        ))}
      </LinkList>

      <SectionTitle id="operations">Operations</SectionTitle>
      <div className="not-prose grid gap-8">
      {flatGroups(groups(d)).map(({ group, depth }) => {
        ancestry[depth] = group.title;
        ancestry.length = depth + 1;
        return (
        <section key={group.slug} id={`group-${group.slug}`} className="min-w-0 scroll-mt-28">
          <h3 className="text-base font-semibold text-foreground">
            {group.resource ? (
              <a href={resourceUrl(group.resource)} className="hover:text-foreground">
                {ancestry.join(' / ')}
              </a>
            ) : (
              ancestry.join(' / ')
            )}
          </h3>
          {group.operations.length ? (
            <LinkList>
              {group.operations.map((op) => (
                <OperationRow key={op.id} op={op} />
              ))}
            </LinkList>
          ) : null}
        </section>
      ); })}
      </div>
    </div>
  );
}
