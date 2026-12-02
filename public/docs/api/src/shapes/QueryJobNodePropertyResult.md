# QueryJobNodePropertyResult

<p>A node-property column committed by an algorithm job.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>property</code> | <code>property</code> | [PropertyName](../shapes/PropertyName.md) | Yes | — | length: <code>{&quot;max&quot;:63,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z][A-Za-z0-9_]{0,62}$&quot;</code> | <p>The property to use in subsequent queries.</p>  |
| <code>valueType</code> | <code>valueType</code> | [QueryJobResultValueType](../shapes/QueryJobResultValueType.md) | Yes | — | — | <p>The scalar type stored in the property column.</p>  |
| <code>computedFromGeneration</code> | <code>computedFromGeneration</code> | [GraphGeneration](../shapes/GraphGeneration.md) | Yes | — | range: <code>{&quot;max&quot;:9007199254740991,&quot;min&quot;:0}</code> | <p>The exact graph generation the algorithm read.</p>  |
| <code>generation</code> | <code>generation</code> | [GraphGeneration](../shapes/GraphGeneration.md) | Yes | — | range: <code>{&quot;max&quot;:9007199254740991,&quot;min&quot;:0}</code> | <p>The first generation guaranteed to contain the complete result.</p> <p>Wait for <code>succeeded</code>, then pass this as <code>readView.atLeastGeneration</code> to <a href="../operations/API_ExecuteQuery.md">ExecuteQuery</a> when reading the result.</p>  |
| <code>nodesWritten</code> | <code>nodesWritten</code> | [Count](../shapes/Count.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>How many nodes received a value.</p>  |
