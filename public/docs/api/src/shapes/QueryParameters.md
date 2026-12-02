# QueryParameters

<p>Values for the placeholders in a statement, by name.
Node, relationship and path values are refused, including inside lists.</p>

Type: <code>map</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>key</code> | <code>key</code> | [PropertyName](../shapes/PropertyName.md) | No | — | length: <code>{&quot;max&quot;:63,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z][A-Za-z0-9_]{0,62}$&quot;</code> |  |
| <code>value</code> | <code>value</code> | [ResultValue](../shapes/ResultValue.md) | No | — | — |  |

Constraints: length: <code>{&quot;max&quot;:100,&quot;min&quot;:null}</code>.
