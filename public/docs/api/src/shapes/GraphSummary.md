# GraphSummary

<p>Enough of a graph to name it and route to it. <a href="../operations/API_GetGraph.md">GetGraph</a> reads the rest.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>id</code> | <code>id</code> | [GraphId](../shapes/GraphId.md) | Yes | — | length: <code>{&quot;max&quot;:36,&quot;min&quot;:28}</code>; pattern: <code>&quot;^g_[0-9a-hjkmnp-tv-z]{26}(_([a-z]{3}-)?[a-z]{3})?$&quot;</code> | <p>The service-assigned graph identifier.</p>  |
| <code>name</code> | <code>name</code> | [GraphName](../shapes/GraphName.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\s\\x00-\\x1F\\x7F-\\x9F]([^\\x00-\\x1F\\x7F-\\x9F]*[^\\s\\x00-\\x1F\\x7F-\\x9F])?$&quot;</code> | <p>The graph's display name, unique within the organization.</p>  |
| <code>homeRegion</code> | <code>homeRegion</code> | [GraphHomeRegion](../shapes/GraphHomeRegion.md) | Yes | — | — | <p>The graph's home region, fixed at creation.</p>  |
| <code>groupId</code> | <code>groupId</code> | [GraphGroupId](../shapes/GraphGroupId.md) | No | — | length: <code>{&quot;max&quot;:29,&quot;min&quot;:29}</code>; pattern: <code>&quot;^gg_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>Absent for an ungrouped graph.</p>  |
