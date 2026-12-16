# UpdateGraphBackupScheduleInput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>scheduleId</code> | <code>scheduleId</code> | [GraphBackupScheduleId](../shapes/GraphBackupScheduleId.md) | Yes | — | length: <code>{&quot;max&quot;:41,&quot;min&quot;:36}</code>; pattern: <code>&quot;^gbs[_-]([a-z]{3}[0-9]-)?[0-9a-f]{32}$&quot;</code> | <p>The service-assigned schedule identifier.</p>  |
| <code>clientToken</code> | <code>clientToken</code> | [ClientToken](../shapes/ClientToken.md) | No | — | length: <code>{&quot;max&quot;:128,&quot;min&quot;:8}</code>; pattern: <code>&quot;^[A-Za-z0-9._-]+$&quot;</code> | <p>Stable token for this logical request. Generated clients populate it when omitted; reuse it to retry after a lost response.</p>  |
| <code>expectedRevision</code> | <code>expectedRevision</code> | [Revision](../shapes/Revision.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[0-9A-Za-z]+$&quot;</code> | <p>The current revision returned by a resource read. A stale value returns ConflictException. Read again and reconcile before submitting a new request.</p>  |
| <code>name</code> | <code>name</code> | [BackupScheduleName](../shapes/BackupScheduleName.md) | No | — | length: <code>{&quot;max&quot;:200,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\x00-\\x1F\\x7F-\\x9F]+$&quot;</code> | <p>Omit this field to leave it unchanged; send null to clear it.</p> <p>Send <code>null</code> to clear.</p>  <strong>Clearable:</strong> send <code>null</code> to clear; omit to leave unchanged. |
| <code>status</code> | <code>status</code> | [GraphBackupScheduleActivation](../shapes/GraphBackupScheduleActivation.md) | No | — | — | <p>Set the activation state. Omit this field to keep the current state.</p>  |
| <code>frequency</code> | <code>frequency</code> | [GraphBackupFrequency](../shapes/GraphBackupFrequency.md) | No | — | — | <p>How often to create a backup.</p>  |
| <code>retentionSeconds</code> | <code>retentionSeconds</code> | [BackupScheduleRetentionInputSeconds](../shapes/BackupScheduleRetentionInputSeconds.md) | No | — | range: <code>{&quot;max&quot;:316224000,&quot;min&quot;:3600}</code> | <p>The retention for future backups. Omit to keep the current duration.</p>  |
| <code>additionalRegions</code> | <code>additionalRegions</code> | [AdditionalBackupRegions](../shapes/AdditionalBackupRegions.md) | No | — | length: <code>{&quot;max&quot;:8,&quot;min&quot;:null}</code> | <p>Omission keeps the current selection; [] removes future copies.</p>  |
