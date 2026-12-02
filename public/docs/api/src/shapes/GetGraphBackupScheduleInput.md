# GetGraphBackupScheduleInput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>scheduleId</code> | <code>scheduleId</code> | [GraphBackupScheduleId](../shapes/GraphBackupScheduleId.md) | Yes | — | length: <code>{&quot;max&quot;:41,&quot;min&quot;:36}</code>; pattern: <code>&quot;^gbs[_-]([a-z]{3}[0-9]-)?[0-9a-f]{32}$&quot;</code> | <p>The service-assigned schedule identifier.</p>  |
