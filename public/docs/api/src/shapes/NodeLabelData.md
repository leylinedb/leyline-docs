# NodeLabelData

<p>One node label, and the properties seen on nodes carrying it.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>name</code> | <code>name</code> | [SchemaName](../shapes/SchemaName.md) | Yes | — | length: <code>{&quot;max&quot;:256,&quot;min&quot;:1}</code> | <p>The observed node label.</p>  |
| <code>properties</code> | <code>properties</code> | [NameList](../shapes/NameList.md) | Yes | — | length: <code>{&quot;max&quot;:1000,&quot;min&quot;:0}</code> | <p>Properties observed on nodes with this label. Not a guarantee that every such node has them — there is no schema enforcing that — only that at least one did.</p>  |
