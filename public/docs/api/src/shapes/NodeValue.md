# NodeValue

<p>A node in a query result.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>key</code> | <code>key</code> | [NodeKey](../shapes/NodeKey.md) | Yes | — | length: <code>{&quot;max&quot;:65535,&quot;min&quot;:0}</code> | <p>The node's key.</p>  |
| <code>labels</code> | <code>labels</code> | [NodeLabels](../shapes/NodeLabels.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:null}</code> | <p>The node's labels, sorted and unique. Empty for an unlabeled node.</p>  |
| <code>props</code> | <code>props</code> | [ResultProperties](../shapes/ResultProperties.md) | Yes | — | length: <code>{&quot;max&quot;:655360,&quot;min&quot;:null}</code> | <p>The node's properties.</p>  |
