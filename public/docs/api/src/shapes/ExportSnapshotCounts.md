# ExportSnapshotCounts

<p>The number of records in the snapshot an export pinned at start.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>nodes</code> | <code>nodes</code> | [Count](../shapes/Count.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Nodes in the pinned snapshot.</p>  |
| <code>edges</code> | <code>edges</code> | [Count](../shapes/Count.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Edges in the pinned snapshot.</p>  |
