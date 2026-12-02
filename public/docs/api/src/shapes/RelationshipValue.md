# RelationshipValue

<p>A relationship in a query result.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>src</code> | <code>src</code> | [NodeKey](../shapes/NodeKey.md) | Yes | — | length: <code>{&quot;max&quot;:65535,&quot;min&quot;:0}</code> | <p>The key of the node the relationship starts at.</p>  |
| <code>label</code> | <code>label</code> | [ResultRelationshipLabel](../shapes/ResultRelationshipLabel.md) | Yes | — | length: <code>{&quot;max&quot;:5242880,&quot;min&quot;:0}</code> | <p>The relationship's label.</p>  |
| <code>dst</code> | <code>dst</code> | [NodeKey](../shapes/NodeKey.md) | Yes | — | length: <code>{&quot;max&quot;:65535,&quot;min&quot;:0}</code> | <p>The key of the node the relationship ends at.</p>  |
| <code>props</code> | <code>props</code> | [ResultProperties](../shapes/ResultProperties.md) | Yes | — | length: <code>{&quot;max&quot;:655360,&quot;min&quot;:null}</code> | <p>The relationship's properties.</p>  |
