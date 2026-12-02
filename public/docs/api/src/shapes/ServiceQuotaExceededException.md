# ServiceQuotaExceededException

<p>A resource or spending quota has been reached.</p>
<p>Use <code>quotaCode</code> to choose recovery. Remove an unneeded resource, change
the applicable limit, or request a quota increase. Daily quotas clear at
the next UTC day; waiting briefly does not resolve them.</p>
<p>For <code>organization.monthlySpendCap</code>, raise or remove the cap, or wait
for the next UTC month. <code>month</code> and <code>monthlyLimitMicroUsd</code> identify
the affected month and cap.</p>
<p>For <code>organization.balance</code>, add credit or reduce the cost reserved by
active work. Rates play no part in the decision. A personal organization
created at signup is admitted while no usage has been priced against it in
the current month.
Long-running work can be refused when its estimated maximum cost exceeds
the amount available after existing reservations.</p>
<p>A spending refusal does not delete stored data. Metadata reads and
permitted cleanup remain available. A spend cap is organization-wide and
approximate: it is judged after usage is recorded, so spending can pass it.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>requestId</code> | <code>requestId</code> | [RequestId](../shapes/RequestId.md) | No | — | length: <code>{&quot;max&quot;:128,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[!-~]+$&quot;</code> | <p>Identifies this request, for support and for correlating your own logs with ours. Quote it when reporting a problem.</p>  |
| <code>message</code> | <code>message</code> | [ErrorMessage](../shapes/ErrorMessage.md) | Yes | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code> | <p>A human-readable description. Handle the error by its type and structured fields.</p>  |
| <code>quotaCode</code> | <code>quotaCode</code> | [QuotaCode](../shapes/QuotaCode.md) | Yes | — | — | <p>Names the quota that was reached.</p>  |
| <code>resourceType</code> | <code>resourceType</code> | [ResourceType](../shapes/ResourceType.md) | No | — | — | <p>What the quota is counted on: the organization for its own limits, the graph for <code>graph.indexes</code>, the user for <code>user.organizations</code>.</p>  |
| <code>resourceId</code> | <code>resourceId</code> | [ResourceId](../shapes/ResourceId.md) | No | — | length: <code>{&quot;max&quot;:256,&quot;min&quot;:1}</code> | <p>The identifier of that resource.</p>  |
| <code>month</code> | <code>month</code> | [Month](../shapes/Month.md) | No | — | length: <code>{&quot;max&quot;:7,&quot;min&quot;:7}</code>; pattern: <code>&quot;^[0-9]{4}-(0[1-9]&#124;1[0-2])$&quot;</code> | <p>The calendar month (UTC) whose spend reached the cap. Present when <code>quotaCode</code> is <code>organization.monthlySpendCap</code>.</p>  |
| <code>monthlyLimitMicroUsd</code> | <code>monthlyLimitMicroUsd</code> | [SpendCapMicroUsd](../shapes/SpendCapMicroUsd.md) | No | — | range: <code>{&quot;max&quot;:10000000000000,&quot;min&quot;:0}</code> | <p>The cap that was reached, in millionths of a US dollar. Present when <code>quotaCode</code> is <code>organization.monthlySpendCap</code>.</p>  |
