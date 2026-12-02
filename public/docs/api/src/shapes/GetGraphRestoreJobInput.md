# GetGraphRestoreJobInput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>jobId</code> | <code>jobId</code> | [GraphRestoreJobId](../shapes/GraphRestoreJobId.md) | Yes | — | length: <code>{&quot;max&quot;:36,&quot;min&quot;:36}</code>; pattern: <code>&quot;^grj[_-][0-9a-f]{32}$&quot;</code> | <p>The service-assigned restore job identifier.</p>  |
