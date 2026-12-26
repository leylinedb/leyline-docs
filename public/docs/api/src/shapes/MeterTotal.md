# MeterTotal

<p>One meter's total for a month.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>meterId</code> | <code>meterId</code> | [MeterId](../shapes/MeterId.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[a-z][a-z0-9]*(\\.[a-z][a-zA-Z0-9]*)*$&quot;</code> | <p>The billing meter summarized by this total.</p>  |
| <code>unit</code> | <code>unit</code> | [MeterUnit](../shapes/MeterUnit.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code> | <p>What <code>usageMilliUnits</code> is counted in a thousandth of.</p>  |
| <code>usageMilliUnits</code> | <code>usageMilliUnits</code> | [MeterMilliUnits](../shapes/MeterMilliUnits.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>How much was used, in thousandths of <code>unit</code>, rounded down. Charges are computed from exact counts, not from this figure.</p>  |
| <code>costMicroUsd</code> | <code>costMicroUsd</code> | [MicroUsd](../shapes/MicroUsd.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>What it cost, in millionths of a US dollar.</p>  |
| <code>settledThrough</code> | <code>settledThrough</code> | [Date](../shapes/Date.md) | No | — | length: <code>{&quot;max&quot;:10,&quot;min&quot;:10}</code>; pattern: <code>&quot;^[0-9]{4}-(0[1-9]&#124;1[0-2])-(0[1-9]&#124;[12][0-9]&#124;3[01])$&quot;</code> | <p>The last UTC day settled for this meter. The quantity on that day and earlier days does not change. Meters settle independently. A month's meter quantity is settled once this reaches the month's last day. Each day is priced at the rates in effect on that day. Absent if no day has settled.</p>  |
| <code>quantity</code> | <code>quantity</code> | [Count](../shapes/Count.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Exact base-unit total for the month: request or unit counts for request and unit meters, bytes for transfer, import, export, restore and replication meters, and byte-days for storage meters (with backup and replica byte-milliseconds floored to byte-days). Matches the sum of <code>UsageDayMeter.quantity</code> across the month.</p>  |
