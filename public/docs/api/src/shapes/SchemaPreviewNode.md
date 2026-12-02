# SchemaPreviewNode

<p>A node-label category observed in a schema preview.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>id</code> | <code>id</code> | [SchemaPreviewNodeId](../shapes/SchemaPreviewNodeId.md) | Yes | — | length: <code>{&quot;max&quot;:262,&quot;min&quot;:1}</code> | <p>The category identifier used by edges in this preview.</p>  |
| <code>label</code> | <code>label</code> | [SchemaName](../shapes/SchemaName.md) | No | — | length: <code>{&quot;max&quot;:256,&quot;min&quot;:1}</code> | <p>Absent for an observed unlabeled node. A literal label named "Unlabeled" remains a different type.</p>  |
