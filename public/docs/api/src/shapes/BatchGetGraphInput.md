# BatchGetGraphInput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>graphIds</code> | <code>graphIds</code> | [BatchGraphIds](../shapes/BatchGraphIds.md) | Yes | — | length: <code>{&quot;max&quot;:50,&quot;min&quot;:1}</code> | <p>The distinct graph identifiers to retrieve, up to 50.</p>  |
