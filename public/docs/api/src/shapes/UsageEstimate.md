# UsageEstimate

<p>A projection of where the current month will land.</p>
<p>An estimate, and labelled as one: storage is assumed to stay at its latest
observed level for the rest of the month, and query volume to continue at
the month's average so far.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>toDateMicroUsd</code> | <code>toDateMicroUsd</code> | [MicroUsd](../shapes/MicroUsd.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>What has accrued so far, in millionths of a US dollar. The same figure as the month's total.</p>  |
| <code>projectedMicroUsd</code> | <code>projectedMicroUsd</code> | [MicroUsd](../shapes/MicroUsd.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Where the month lands if usage continues as it has. In millionths of a US dollar.</p>  |
