# UsageLineItem

<p>A graph's usage for one UTC day, priced with that day's applicable rates.
Monthly usage totals are sums of these line items.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>date</code> | <code>date</code> | [Date](../shapes/Date.md) | Yes | — | length: <code>{&quot;max&quot;:10,&quot;min&quot;:10}</code>; pattern: <code>&quot;^[0-9]{4}-(0[1-9]&#124;1[0-2])-(0[1-9]&#124;[12][0-9]&#124;3[01])$&quot;</code> | <p>The day this line covers.</p>  |
| <code>graphId</code> | <code>graphId</code> | [GraphId](../shapes/GraphId.md) | Yes | — | length: <code>{&quot;max&quot;:36,&quot;min&quot;:28}</code>; pattern: <code>&quot;^g_[0-9a-hjkmnp-tv-z]{26}(_([a-z]{3}-)?[a-z]{3})?$&quot;</code> | <p>Which graph.</p>  |
| <code>graphName</code> | <code>graphName</code> | [GraphName](../shapes/GraphName.md) | No | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\s\\x00-\\x1F\\x7F-\\x9F]([^\\x00-\\x1F\\x7F-\\x9F]*[^\\s\\x00-\\x1F\\x7F-\\x9F])?$&quot;</code> | <p>The graph's current name, or its name at deletion. Absent when no name is available for the recorded graph identifier.</p>  |
| <code>graphStatus</code> | <code>graphStatus</code> | [GraphStatus](../shapes/GraphStatus.md) | No | — | — | <p>Whether the graph still exists. Present exactly when <code>graphName</code> is.</p>  |
| <code>meters</code> | <code>meters</code> | [UsageLineMeterList](../shapes/UsageLineMeterList.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:null}</code> | <p>Daily quantities and their allocated costs, in catalog order. Includes zero quantities. Replica meters have one entry per destination, ordered by region; index detail remains in <code>indexes</code>.</p>  |
| <code>nodeCount</code> | <code>nodeCount</code> | [Count](../shapes/Count.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Nodes in the graph when that day's storage was measured. Absent on a day with no storage measurement, such as a day that only carries backup usage.</p>  |
| <code>edgeCount</code> | <code>edgeCount</code> | [Count](../shapes/Count.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Relationships in the graph when that day's storage was measured. Present exactly when <code>nodeCount</code> is.</p>  |
| <code>costMicroUsd</code> | <code>costMicroUsd</code> | [MicroUsd](../shapes/MicroUsd.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>What this line cost in total, in millionths of a US dollar.</p>  |
| <code>indexes</code> | <code>indexes</code> | [IndexUsageList](../shapes/IndexUsageList.md) | Yes | — | length: <code>{&quot;max&quot;:1000,&quot;min&quot;:null}</code> | <p>How much each of this graph's indexes occupied that day.</p>  |
