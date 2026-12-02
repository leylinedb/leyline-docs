# EstimateQueryOutput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>readView</code> | <code>readView</code> | [ResolvedGraphReadView](../shapes/ResolvedGraphReadView.md) | No | — | — | <p>The committed state used for the estimate, when available.</p>  |
| <code>estimatedReadUnits</code> | <code>estimatedReadUnits</code> | [ReadUnits](../shapes/ReadUnits.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Estimated logical work, in the same read units reported after an executed query: one unit per 4 KiB, rounded up, with a minimum of one. This is an estimate, not a spending limit or price quote.</p>  |
| <code>executionClass</code> | <code>executionClass</code> | [QueryEstimateExecutionClass](../shapes/QueryEstimateExecutionClass.md) | Yes | — | — | <p>Which execution API accepts the original statement.</p>  |
| <code>generation</code> | <code>generation</code> | [GraphGeneration](../shapes/GraphGeneration.md) | Yes | — | range: <code>{&quot;max&quot;:9007199254740991,&quot;min&quot;:0}</code> | <p>The immutable graph generation whose metadata produced the estimate. Estimate again after this generation changes when the distinction matters.</p>  |
