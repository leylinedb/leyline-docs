# UsageLineMeter

<p>One meter's graph-day quantity and allocated cost.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>meterId</code> | <code>meterId</code> | [MeterId](../shapes/MeterId.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[a-z][a-z0-9]*(\\.[a-z][a-zA-Z0-9]*)*$&quot;</code> | <p>The catalog meter measured by this entry.</p>  |
| <code>region</code> | <code>region</code> | [GraphHomeRegion](../shapes/GraphHomeRegion.md) | No | — | — | <p>The replica destination. Present for each regional replica entry; absent for other meters and zero replica entries with no destinations.</p>  |
| <code>quantity</code> | <code>quantity</code> | [Count](../shapes/Count.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Base-unit count: bytes for storage, recovery, import and egress; request counts for request meters; read, write, or compute units for those meters. Recovery storage is the day's average bytes held, floored. Costs use exact internal quantities before that rounding. Other storage uses the held byte count for this day, not a monthly quantity.</p>  |
| <code>costMicroUsd</code> | <code>costMicroUsd</code> | [MicroUsd](../shapes/MicroUsd.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>This meter's share of the globally priced day's cost.</p>  |
| <code>marginalPriceMicroUsdPerUnit</code> | <code>marginalPriceMicroUsdPerUnit</code> | [MicroUsd](../shapes/MicroUsd.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Marginal price per quoted <code>Rate.unit</code> at this line's month position. Absent when the line was not priced. A zero is a measured free tier.</p>  |
