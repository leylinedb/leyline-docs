# RateTier

<p>One tier of a tiered price.</p>
<p>Each unit is charged at the price of the tier it falls into, so a free
allowance is a first tier priced at zero and a volume discount is a later
tier priced lower.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>upToMilliUnits</code> | <code>upToMilliUnits</code> | [TierCeilingMilliUnits](../shapes/TierCeilingMilliUnits.md) | No | — | range: <code>{&quot;max&quot;:1000000000000,&quot;min&quot;:1}</code> | <p>The top of this tier in thousandths of the meter's <code>unit</code>, counted cumulatively across the month (across the whole pool where the rate names a <code>tierPool</code>): 500 on a <code>GB-month</code> meter is half a gigabyte-month, and 100 on an <code>M requests</code> meter is 100,000 requests. Absent on the last tier, which covers everything beyond the one before it.</p>  |
| <code>priceMicroUsdPerUnit</code> | <code>priceMicroUsdPerUnit</code> | [MicroUsd](../shapes/MicroUsd.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>The price of one unit within this tier, in millionths of a US dollar.</p>  |
