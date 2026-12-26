import type { Description, Shape } from '@/lib/api/describe';
import { fieldId, isEnumShape, usedBy } from '@/lib/api/reference';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Chip, Code, FieldCard, LinkList, Members, NoteChips, OperationRow, Prose, SectionTitle, SMALL_PROSE } from './parts';
import { StatusBadge } from './badges';

export function ShapeView({ d, shape }: { d: Description; shape: Shape }) {
  const users = usedBy(d, shape);
  const isEnum = isEnumShape(shape);
  const kind = shape.error ? 'Error' : shape.kind === 'union' ? 'Union — exactly one member is set' : isEnum ? 'Enum' : 'Object';

  return (
    <div>
      <div className="not-prose flex flex-wrap gap-1.5">
        <Chip>{kind}</Chip>
        {shape.error ? (
          <Chip tone="failure">
            HTTP {shape.error.status} · {shape.error.fault === 'client' ? 'caller' : 'server'} fault
          </Chip>
        ) : null}
        {shape.error?.retryable ? <Chip>Retryable</Chip> : null}
        {shape.sensitive ? <Chip>Sensitive</Chip> : null}
        <NoteChips notes={shape.notes} internal={shape.internal} history={shape.history} />
      </div>

      <Prose d={d} html={shape.documentation.html} className="api-introduction mt-5" lead={shape.summary} outline />

      {isEnum ? (
        <>
          <SectionTitle id="values">Values</SectionTitle>
          <div className="not-prose">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Value</TableHead>
                  <TableHead>Meaning</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(shape.values ?? []).map((v) => (
                  <TableRow key={v.name} id={fieldId('m', v.name)} className="scroll-mt-28 target:bg-on-fill/60 dark:target:bg-live/10">
                    <TableCell className="align-top">
                      <code className="font-mono text-sm text-foreground">{JSON.stringify(v.value)}</code>
                    </TableCell>
                    <TableCell className="whitespace-normal">
                      <Prose d={d} html={v.documentation.html} className={SMALL_PROSE} />
                      <span className="flex flex-wrap gap-1.5 empty:hidden">
                        <NoteChips notes={v.notes} history={v.history} />
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </>
      ) : (
        <>
          <SectionTitle id="members">{shape.kind === 'union' ? 'Members (one of)' : 'Members'}</SectionTitle>
          <FieldCard>
            <Members d={d} members={shape.members} variants={shape.kind === 'union'} />
          </FieldCard>
        </>
      )}

      {shape.error?.sample?.message?.body != null ? (
        <>
          <SectionTitle id="response">Response</SectionTitle>
          <p className="not-prose mb-2 flex items-center gap-2 text-xs text-faint">
            <StatusBadge status={shape.error.status} /> generated sample
          </p>
          <Code code={JSON.stringify(shape.error.sample.message.body, null, 2)} lang="json" />
        </>
      ) : null}

      {users.length ? (
        <>
          <SectionTitle id="used-by">Used by</SectionTitle>
          <LinkList>
            {users.map((op) => (
              <OperationRow key={op.id} op={op} />
            ))}
          </LinkList>
        </>
      ) : null}

    </div>
  );
}
