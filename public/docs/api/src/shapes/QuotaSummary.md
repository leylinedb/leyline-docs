# QuotaSummary

<p>One quota that applies to an organization.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>quotaCode</code> | <code>quotaCode</code> | [QuotaCode](../shapes/QuotaCode.md) | Yes | — | — | <p>The quota, as a refusal names it.</p>  |
| <code>unit</code> | <code>unit</code> | [QuotaUnit](../shapes/QuotaUnit.md) | Yes | — | — | <p>What <code>defaultValue</code> and <code>appliedValue</code> measure.</p>  |
| <code>defaultValue</code> | <code>defaultValue</code> | [QuotaValue](../shapes/QuotaValue.md) | Yes | — | range: <code>{&quot;max&quot;:9007199254740991,&quot;min&quot;:0}</code> | <p>The value an organization has unless it is given another.</p>  |
| <code>appliedValue</code> | <code>appliedValue</code> | [QuotaValue](../shapes/QuotaValue.md) | Yes | — | range: <code>{&quot;max&quot;:9007199254740991,&quot;min&quot;:0}</code> | <p>The value in effect for this organization.</p>  |
| <code>defaultBurst</code> | <code>defaultBurst</code> | [QuotaValue](../shapes/QuotaValue.md) | No | — | range: <code>{&quot;max&quot;:9007199254740991,&quot;min&quot;:0}</code> | <p>The default burst, in requests. Present only for a request rate.</p>  |
| <code>appliedBurst</code> | <code>appliedBurst</code> | [QuotaValue](../shapes/QuotaValue.md) | No | — | range: <code>{&quot;max&quot;:9007199254740991,&quot;min&quot;:0}</code> | <p>The burst in effect for this organization, in requests. Present only for a request rate.</p>  |
| <code>adjustable</code> | <code>adjustable</code> | [QuotaAdjustable](../shapes/QuotaAdjustable.md) | Yes | — | — | <p>Whether this organization's value can be changed from the default.</p>  |
