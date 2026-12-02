# QueryJobRowsResult

<p>A completed read-only job's result metadata.
Fetch rows using the result-list operation for the graph or history job
before <code>expiresAt</code>.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>columns</code> | <code>columns</code> | [ColumnList](../shapes/ColumnList.md) | Yes | — | length: <code>{&quot;max&quot;:1000,&quot;min&quot;:0}</code> | <p>Column names in the order used by result rows.</p>  |
| <code>rowCount</code> | <code>rowCount</code> | [Count](../shapes/Count.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>The total number of stored result rows.</p>  |
| <code>readView</code> | <code>readView</code> | [ResolvedGraphReadView](../shapes/ResolvedGraphReadView.md) | Yes | — | — | <p>The committed state used by the job.</p>  |
| <code>expiresAt</code> | <code>expiresAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When result rows become unavailable.</p>  |
