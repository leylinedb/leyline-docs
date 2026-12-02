# Rate

<p>What one meter costs from one date.</p>
<p>A meter's price can change on a date set ahead of time, so the API lists
one rate for each schedule: the one in force today and every later one
already written.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>meterId</code> | <code>meterId</code> | [MeterId](../shapes/MeterId.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[a-z][a-z0-9]*(\\.[a-z][a-zA-Z0-9]*)*$&quot;</code> | <p>The billing meter this rate prices.</p>  |
| <code>unit</code> | <code>unit</code> | [MeterUnit](../shapes/MeterUnit.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code> | <p>What one unit is.</p>  |
| <code>source</code> | <code>source</code> | [RateSource](../shapes/RateSource.md) | Yes | — | — | <p>Whether this is the standard price or one negotiated for your organization.</p>  |
| <code>effectiveFrom</code> | <code>effectiveFrom</code> | [Date](../shapes/Date.md) | Yes | — | length: <code>{&quot;max&quot;:10,&quot;min&quot;:10}</code>; pattern: <code>&quot;^[0-9]{4}-(0[1-9]&#124;1[0-2])-(0[1-9]&#124;[12][0-9]&#124;3[01])$&quot;</code> | <p>The first day this schedule applies. For the schedule in force today it is the day it took effect, which is on or before today.</p>  |
| <code>tiers</code> | <code>tiers</code> | [RateTierList](../shapes/RateTierList.md) | Yes | — | length: <code>{&quot;max&quot;:10,&quot;min&quot;:1}</code> | <p>The tiered schedule, in ascending usage order. A flat price is one tier with no ceiling. A free allowance is a first tier priced at zero, and the last tier is always unbounded.</p>  |
| <code>tierPool</code> | <code>tierPool</code> | [TierPool](../shapes/TierPool.md) | No | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code> | <p>Meters that share one allowance. Where present, <code>upToMilliUnits</code> counts the month's usage of every meter in the same pool together — <code>storage</code> for data and index storage, <code>requests</code> for read and write requests — so a free tier is one allowance for the pool, not one per meter. Each meter still charges its own price past it. Absent for a meter counted alone.</p>  |
