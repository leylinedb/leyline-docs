# GetUsageInput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization whose resources this request addresses.</p>  |
| <code>month</code> | <code>month</code> | [Month](../shapes/Month.md) | No | — | length: <code>{&quot;max&quot;:7,&quot;min&quot;:7}</code>; pattern: <code>&quot;^[0-9]{4}-(0[1-9]&#124;1[0-2])$&quot;</code> | <p>Which month to report. Defaults to the current one, which is also the only month that carries an estimate.</p>  |
