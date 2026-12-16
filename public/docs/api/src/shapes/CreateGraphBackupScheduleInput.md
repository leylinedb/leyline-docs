# CreateGraphBackupScheduleInput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>clientToken</code> | <code>clientToken</code> | [ClientToken](../shapes/ClientToken.md) | No | — | length: <code>{&quot;max&quot;:128,&quot;min&quot;:8}</code>; pattern: <code>&quot;^[A-Za-z0-9._-]+$&quot;</code> | <p>Stable token for this logical request. Generated clients populate it when omitted; reuse it to retry after a lost response.</p>  |
| <code>sourceGraphId</code> | <code>sourceGraphId</code> | [GraphId](../shapes/GraphId.md) | Yes | — | length: <code>{&quot;max&quot;:36,&quot;min&quot;:28}</code>; pattern: <code>&quot;^g_[0-9a-hjkmnp-tv-z]{26}(_([a-z]{3}-)?[a-z]{3})?$&quot;</code> | <p>The graph this schedule backs up.</p>  |
| <code>name</code> | <code>name</code> | [BackupScheduleName](../shapes/BackupScheduleName.md) | No | — | length: <code>{&quot;max&quot;:200,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\x00-\\x1F\\x7F-\\x9F]+$&quot;</code> | <p>An optional display name for the schedule.</p>  |
| <code>status</code> | <code>status</code> | [GraphBackupScheduleActivation](../shapes/GraphBackupScheduleActivation.md) | Yes | — | — | <p>Whether the schedule starts enabled or disabled.</p>  |
| <code>frequency</code> | <code>frequency</code> | [GraphBackupFrequency](../shapes/GraphBackupFrequency.md) | Yes | — | — | <p>How often to create a backup.</p>  |
| <code>retentionSeconds</code> | <code>retentionSeconds</code> | [BackupScheduleRetentionInputSeconds](../shapes/BackupScheduleRetentionInputSeconds.md) | Yes | — | range: <code>{&quot;max&quot;:316224000,&quot;min&quot;:3600}</code> | <p>Each backup's retention period, measured in whole seconds from its start.</p>  |
| <code>additionalRegions</code> | <code>additionalRegions</code> | [AdditionalBackupRegions](../shapes/AdditionalBackupRegions.md) | No | — | length: <code>{&quot;max&quot;:8,&quot;min&quot;:null}</code> | <p>Extra regions to copy each future backup to.</p>  |
