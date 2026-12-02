# PutSpendCapInput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization whose resources this request addresses.</p>  |
| <code>monthlyLimitMicroUsd</code> | <code>monthlyLimitMicroUsd</code> | [SpendCapMicroUsd](../shapes/SpendCapMicroUsd.md) | Yes | — | range: <code>{&quot;max&quot;:10000000000000,&quot;min&quot;:0}</code> | <p>The monthly limit, in millionths of a US dollar. Zero refuses all billable work.</p>  |
