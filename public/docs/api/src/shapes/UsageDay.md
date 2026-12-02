# UsageDay

<p>An organization's usage on one UTC day, every meter listed whether or not
it was used.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>date</code> | <code>date</code> | [Date](../shapes/Date.md) | Yes | — | length: <code>{&quot;max&quot;:10,&quot;min&quot;:10}</code>; pattern: <code>&quot;^[0-9]{4}-(0[1-9]&#124;1[0-2])-(0[1-9]&#124;[12][0-9]&#124;3[01])$&quot;</code> | <p>The UTC calendar day: from its midnight UTC up to, not including, the next.</p>  |
| <code>meters</code> | <code>meters</code> | [UsageDayMeterList](../shapes/UsageDayMeterList.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:null}</code> | <p>Daily usage and settlement status for every billing meter.</p>  |
