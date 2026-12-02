# ExportCounts

<p>What an export has written so far.</p>
<p>Counts only ever grow, and each is absent until the stage that measures it
has run.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>nodes</code> | <code>nodes</code> | [Count](../shapes/Count.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Nodes written so far.</p>  |
| <code>edges</code> | <code>edges</code> | [Count](../shapes/Count.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Edges written so far.</p>  |
