# BalanceData

<p>The organization's prepaid balance, credit limit and reservations.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>balanceMicroUsd</code> | <code>balanceMicroUsd</code> | [BalanceMicroUsd](../shapes/BalanceMicroUsd.md) | Yes | — | range: <code>{&quot;max&quot;:1000000000000000,&quot;min&quot;:-1000000000000000}</code> | <p>What the organization holds: credit bought or granted, less the usage priced against it. Negative when usage was priced past what it held (a credit limit, or work admitted just before the balance ran out).</p>  |
| <code>creditLimitMicroUsd</code> | <code>creditLimitMicroUsd</code> | [MicroUsd](../shapes/MicroUsd.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>The most the organization may owe, set by an operator for a contract. Zero for a prepaid organization, and zero once the grant has expired.</p>  |
| <code>creditLimitExpiresAt</code> | <code>creditLimitExpiresAt</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>When the credit limit lapses. Absent when no limit was ever granted. A limit past this time counts as zero in <code>availableMicroUsd</code>.</p>  |
| <code>heldMicroUsd</code> | <code>heldMicroUsd</code> | [MicroUsd](../shapes/MicroUsd.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>What long-running work in flight has reserved: the sum of the holds taken for imports, query and algorithm jobs, index builds, backups and restores that have not ended. Each hold is the work's bounded maximum cost; it is released when the work ends, and the usage the work metered is drawn down from the balance as it is priced.</p>  |
| <code>availableMicroUsd</code> | <code>availableMicroUsd</code> | [BalanceMicroUsd](../shapes/BalanceMicroUsd.md) | Yes | — | range: <code>{&quot;max&quot;:1000000000000000,&quot;min&quot;:-1000000000000000}</code> | <p>What the organization may still spend: the balance plus the credit limit while it is in force, less <code>heldMicroUsd</code>. Billable work is refused at or below zero.</p>  |
