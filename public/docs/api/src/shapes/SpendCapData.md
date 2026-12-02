# SpendCapData

<p>An organization's monthly spend cap.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>monthlyLimitMicroUsd</code> | <code>monthlyLimitMicroUsd</code> | [SpendCapMicroUsd](../shapes/SpendCapMicroUsd.md) | Yes | — | range: <code>{&quot;max&quot;:10000000000000,&quot;min&quot;:0}</code> | <p>The most the organization may spend in one calendar month (UTC), in millionths of a US dollar.</p>  |
| <code>reached</code> | <code>reached</code> | [SpendCapReached](../shapes/SpendCapReached.md) | Yes | — | — | <p>True while this month's priced usage has been judged to have reached the limit and billable requests are being refused. Clears when the month ends or the cap is raised above the month's spend.</p>  |
| <code>updatedAt</code> | <code>updatedAt</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>When the cap was last set. Absent when no timestamp was recorded.</p>  |
| <code>updatedBy</code> | <code>updatedBy</code> | [PrincipalId](../shapes/PrincipalId.md) | No | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9][A-Za-z0-9_-]*$&quot;</code> | <p>Who last set it. Absent when no caller attribution was recorded.</p>  |
