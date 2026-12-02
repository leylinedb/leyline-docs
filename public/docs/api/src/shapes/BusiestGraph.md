# BusiestGraph

<p>One graph's traffic over the window of a busiest-graphs request.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>graphId</code> | <code>graphId</code> | [GraphId](../shapes/GraphId.md) | Yes | — | length: <code>{&quot;max&quot;:36,&quot;min&quot;:28}</code>; pattern: <code>&quot;^g_[0-9a-hjkmnp-tv-z]{26}(_([a-z]{3}-)?[a-z]{3})?$&quot;</code> | <p>The graph.</p>  |
| <code>totals</code> | <code>totals</code> | [MetricTotals](../shapes/MetricTotals.md) | Yes | — | — | <p>The graph's traffic over the window.</p>  |
