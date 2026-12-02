# SchemaVocabulary

<p>Observed node labels, relationship types, and property names.</p>
<p>The graph has no enforced schema. A property observed on one node need
not exist on others. Observations can lag deletions or be capped;
check <code>completeness</code> before treating these lists as complete.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>nodeLabels</code> | <code>nodeLabels</code> | [NodeLabelList](../shapes/NodeLabelList.md) | Yes | — | length: <code>{&quot;max&quot;:1000,&quot;min&quot;:0}</code> | <p>One entry per node label, with the properties seen on nodes carrying it.</p>  |
| <code>edgeTypes</code> | <code>edgeTypes</code> | [NameList](../shapes/NameList.md) | Yes | — | length: <code>{&quot;max&quot;:1000,&quot;min&quot;:0}</code> | <p>The edge type names in use.</p>  |
| <code>properties</code> | <code>properties</code> | [NameList](../shapes/NameList.md) | Yes | — | length: <code>{&quot;max&quot;:1000,&quot;min&quot;:0}</code> | <p>Every node property name in use, whatever label it sits on. What an index covering all labels would be choosing from.</p>  |
| <code>edgeProperties</code> | <code>edgeProperties</code> | [NameList](../shapes/NameList.md) | Yes | — | length: <code>{&quot;max&quot;:1000,&quot;min&quot;:0}</code> | <p>Every edge property name in use.</p>  |
| <code>completeness</code> | <code>completeness</code> | [SchemaCompleteness](../shapes/SchemaCompleteness.md) | Yes | — | — | <p>Whether these lists describe the whole graph or a sample of it.</p>  |
