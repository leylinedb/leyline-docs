import type { Description, Lifecycle, Operation, Resource } from '@/lib/api/describe';
import { resourceUrl, typeRef } from '@/lib/api/reference';
import { Chip, LinkList, LinkRow, NoteChips, OperationRow, Prose, SectionTitle } from './parts';

const LIFECYCLE: (keyof Lifecycle)[] = ['create', 'put', 'read', 'update', 'delete', 'list'];

/** Identifiers or properties: each name and the type it holds. */
function Entries({ d, entries }: { d: Description; entries: Record<string, string> }) {
  return (
    <dl className="not-prose border-t">
      {Object.entries(entries).map(([name, target]) => {
        const ref = typeRef(d, target);
        return (
          <div key={name} className="border-b py-3">
            <dt className="flex flex-wrap items-baseline gap-2.5">
              <code className="font-mono text-sm font-semibold text-foreground">{name}</code>
              <span className="font-mono text-xs text-faint">
                {ref.href ? (
                  <a href={ref.href} className="ref-link">
                    {ref.label}
                  </a>
                ) : (
                  ref.label
                )}
              </span>
            </dt>
          </div>
        );
      })}
    </dl>
  );
}

/**
 * A resource as the model declares it: what names one, what it holds, the
 * operations that make up its lifecycle, the rest that act on it, and the
 * resources that live inside it.
 */
export function ResourceView({ d, resource }: { d: Description; resource: Resource }) {
  const lifecycle = LIFECYCLE.flatMap((slot) => {
    const op = resource.lifecycle[slot] ? d.operations[resource.lifecycle[slot]!] : undefined;
    return op ? [{ slot, op }] : [];
  });
  const inLifecycle = new Set(lifecycle.map((l) => l.op.id));
  const others = resource.operations
    .map((id) => d.operations[id])
    .filter((op): op is Operation => !!op && !inLifecycle.has(op.id))
    .sort((a, b) => a.name.localeCompare(b.name));
  const children = resource.resources.map((id) => d.resources[id]).filter(Boolean);
  const parents = Object.values(d.resources).filter((r) => r.resources.includes(resource.id));

  return (
    <div>
      <div className="not-prose flex flex-wrap gap-1.5">
        <Chip>Resource</Chip>
        {parents.map((p) => (
          <Chip key={p.id} tone="cool">
            In{' '}
            <a href={resourceUrl(p)} className="hover:text-foreground">
              {p.name}
            </a>
          </Chip>
        ))}
        <NoteChips notes={resource.notes} internal={resource.internal} />
      </div>

      <Prose d={d} html={resource.documentation.html} className="api-introduction mt-5" lead={resource.summary} outline />

      {Object.keys(resource.identifiers).length ? (
        <>
          <SectionTitle id="identifiers">Identifiers</SectionTitle>
          <Entries d={d} entries={resource.identifiers} />
        </>
      ) : null}

      {Object.keys(resource.properties).length ? (
        <>
          <SectionTitle id="properties">Properties</SectionTitle>
          <Entries d={d} entries={resource.properties} />
        </>
      ) : null}

      {lifecycle.length ? (
        <>
          <SectionTitle id="lifecycle">Lifecycle</SectionTitle>
          <LinkList>
            {lifecycle.map(({ slot, op }) => (
              <OperationRow key={slot} op={op} note={slot} />
            ))}
          </LinkList>
        </>
      ) : null}

      {others.length ? (
        <>
          <SectionTitle id="operations">Other operations</SectionTitle>
          <LinkList>
            {others.map((op) => (
              <OperationRow key={op.id} op={op} />
            ))}
          </LinkList>
        </>
      ) : null}

      {children.length ? (
        <>
          <SectionTitle id="resources">Resources inside</SectionTitle>
          <LinkList>
            {children.map((child) => (
              <LinkRow key={child.id} href={resourceUrl(child)} name={child.name} note={child.summary} />
            ))}
          </LinkList>
        </>
      ) : null}
    </div>
  );
}
