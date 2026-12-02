# PutAuditConfigurationInput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization whose resources this request addresses.</p>  |
| <code>metadataReads</code> | <code>metadataReads</code> | [Enabled](../shapes/Enabled.md) | Yes | — | — | <p>Record metadata reads, such as listing graphs and checking job status.</p>  |
| <code>dataAccess</code> | <code>dataAccess</code> | [Enabled](../shapes/Enabled.md) | Yes | — | — | <p>Record graph queries, result access and data writes.</p>  |
