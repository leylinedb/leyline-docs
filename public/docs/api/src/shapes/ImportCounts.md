# ImportCounts

<p>What an import has counted so far.</p>
<p>Counts only ever grow, and each is absent until the stage that measures it
has run.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>rowsRead</code> | <code>rowsRead</code> | [Count](../shapes/Count.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Lines read across every source file.</p>  |
| <code>rowsRefused</code> | <code>rowsRefused</code> | [Count](../shapes/Count.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Lines refused because they could not be understood or carried invalid values. Their individual lines are not listed; the count is what the import reports.</p>  |
| <code>nodes</code> | <code>nodes</code> | [Count](../shapes/Count.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Nodes created so far.</p>  |
| <code>edges</code> | <code>edges</code> | [Count](../shapes/Count.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Edges created so far.</p>  |
