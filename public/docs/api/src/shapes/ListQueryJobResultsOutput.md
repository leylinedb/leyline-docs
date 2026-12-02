# ListQueryJobResultsOutput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>columns</code> | <code>columns</code> | [ColumnList](../shapes/ColumnList.md) | Yes | — | length: <code>{&quot;max&quot;:1000,&quot;min&quot;:0}</code> | <p>Column names in the order used by each result row.</p>  |
| <code>rows</code> | <code>rows</code> | [RowList](../shapes/RowList.md) | Yes | — | length: <code>{&quot;max&quot;:2000000,&quot;min&quot;:null}</code> | <p>Result rows in column order. Each value is a one-key object named for its kind (<code>boolean</code>, <code>string</code>, <code>integer</code>, <code>float</code>, <code>list</code>, <code>node</code>, <code>relationship</code>, <code>path</code>); a null is a bare JSON <code>null</code>. A later API version can add a kind: keep a value whose kind you do not know. Continue until nextToken is absent.</p>  |
| <code>readView</code> | <code>readView</code> | [ResolvedGraphReadView](../shapes/ResolvedGraphReadView.md) | Yes | — | — | <p>The committed graph state selected for this query.</p>  |
| <code>nextToken</code> | <code>nextToken</code> | [NextToken](../shapes/NextToken.md) | No | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9_.-]+$&quot;</code> | <p>Present when more results remain. Pass it into the next request; absent on the last page.</p>  |
