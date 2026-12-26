# UsageDayMeter

<p>One meter's usage on one day.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>meterId</code> | <code>meterId</code> | [MeterId](../shapes/MeterId.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[a-z][a-z0-9]*(\\.[a-z][a-zA-Z0-9]*)*$&quot;</code> | <p>The billing meter measured.</p>  |
| <code>unit</code> | <code>unit</code> | [MeterUnit](../shapes/MeterUnit.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code> | <p>What <code>usageMilliUnits</code> is counted in a thousandth of: the same unit as the month's total.</p>  |
| <code>usageMilliUnits</code> | <code>usageMilliUnits</code> | [MeterMilliUnits](../shapes/MeterMilliUnits.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>How much was used that day, in thousandths of <code>unit</code>. A month's days add up to the month's total exactly: each day is the month's running rounded-down quantity less the previous day's, so a day's figure can differ by one from rounding that day alone.</p>  |
| <code>costMicroUsd</code> | <code>costMicroUsd</code> | [MicroUsd](../shapes/MicroUsd.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>What that day's usage cost, in millionths of a US dollar: the day's share of the month's graduated pricing, so a month's days add up to its total.</p>  |
| <code>status</code> | <code>status</code> | [UsageStatus](../shapes/UsageStatus.md) | Yes | — | — | <p>Whether this day's usage is final or can still change.</p>  |
| <code>quantity</code> | <code>quantity</code> | [Count](../shapes/Count.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Base-unit usage for this day: request or unit counts for request and unit meters, bytes for transfer, import, export, restore and replication meters, and daily held bytes for storage meters. Backup and replica storage report the running floored byte-day delta so the days sum to <code>MeterTotal.quantity</code> exactly and settled days stay fixed.</p>  |
