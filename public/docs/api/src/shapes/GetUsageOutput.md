# GetUsageOutput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>month</code> | <code>month</code> | [Month](../shapes/Month.md) | Yes | — | length: <code>{&quot;max&quot;:7,&quot;min&quot;:7}</code>; pattern: <code>&quot;^[0-9]{4}-(0[1-9]&#124;1[0-2])$&quot;</code> | <p>The month reported, echoed so that a defaulted request says what it defaulted to.</p>  |
| <code>meters</code> | <code>meters</code> | [MeterTotalList](../shapes/MeterTotalList.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:null}</code> | <p>One total per meter, every meter listed whether or not it was used.</p>  |
| <code>totalMicroUsd</code> | <code>totalMicroUsd</code> | [MicroUsd](../shapes/MicroUsd.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>What the month cost across all serving regions, in millionths of a US dollar, with allowances and tiers applied once.</p>  |
| <code>estimate</code> | <code>estimate</code> | [UsageEstimate](../shapes/UsageEstimate.md) | No | — | — | <p>Where the month is heading. Present only for the current, incomplete month.</p>  |
