# GetGraphBackupInput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>backupId</code> | <code>backupId</code> | [GraphBackupId](../shapes/GraphBackupId.md) | Yes | — | length: <code>{&quot;max&quot;:40,&quot;min&quot;:35}</code>; pattern: <code>&quot;^gb[_-]([a-z]{3}[0-9]-)?[0-9a-f]{32}$&quot;</code> | <p>The service-assigned backup identifier.</p>  |
