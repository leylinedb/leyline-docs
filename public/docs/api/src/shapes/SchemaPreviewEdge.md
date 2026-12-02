# SchemaPreviewEdge

<p>An observed edge type between preview node categories.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>source</code> | <code>source</code> | [SchemaPreviewNodeId](../shapes/SchemaPreviewNodeId.md) | Yes | — | length: <code>{&quot;max&quot;:262,&quot;min&quot;:1}</code> | <p>The source category's preview identifier.</p>  |
| <code>type</code> | <code>type</code> | [SchemaName](../shapes/SchemaName.md) | Yes | — | length: <code>{&quot;max&quot;:256,&quot;min&quot;:1}</code> | <p>The observed edge type.</p>  |
| <code>target</code> | <code>target</code> | [SchemaPreviewNodeId](../shapes/SchemaPreviewNodeId.md) | Yes | — | length: <code>{&quot;max&quot;:262,&quot;min&quot;:1}</code> | <p>The target category's preview identifier.</p>  |
