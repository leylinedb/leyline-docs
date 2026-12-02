# GraphBackupScheduleData

<p>A backup schedule's configuration, recent attempts, and latest failure.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>id</code> | <code>id</code> | [GraphBackupScheduleId](../shapes/GraphBackupScheduleId.md) | Yes | — | length: <code>{&quot;max&quot;:41,&quot;min&quot;:36}</code>; pattern: <code>&quot;^gbs[_-]([a-z]{3}[0-9]-)?[0-9a-f]{32}$&quot;</code> | <p>The service-assigned schedule identifier.</p>  |
| <code>organizationId</code> | <code>organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>sourceGraphId</code> | <code>sourceGraphId</code> | [GraphId](../shapes/GraphId.md) | Yes | — | length: <code>{&quot;max&quot;:36,&quot;min&quot;:28}</code>; pattern: <code>&quot;^g_[0-9a-hjkmnp-tv-z]{26}(_([a-z]{3}-)?[a-z]{3})?$&quot;</code> | <p>The graph this schedule backs up.</p>  |
| <code>sourceRegion</code> | <code>sourceRegion</code> | [GraphHomeRegion](../shapes/GraphHomeRegion.md) | Yes | — | — | <p>The source graph's home region.</p>  |
| <code>additionalRegions</code> | <code>additionalRegions</code> | [AdditionalBackupRegions](../shapes/AdditionalBackupRegions.md) | Yes | — | length: <code>{&quot;max&quot;:8,&quot;min&quot;:null}</code> | <p>Extra regions for future backup copies.</p>  |
| <code>name</code> | <code>name</code> | [BackupScheduleName](../shapes/BackupScheduleName.md) | No | — | length: <code>{&quot;max&quot;:200,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\x00-\\x1F\\x7F-\\x9F]+$&quot;</code> | <p>An optional display name for the schedule.</p>  |
| <code>status</code> | <code>status</code> | [GraphBackupScheduleStatus](../shapes/GraphBackupScheduleStatus.md) | Yes | — | — | <p>Whether the schedule can create backups.</p>  |
| <code>revision</code> | <code>revision</code> | [Revision](../shapes/Revision.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[0-9A-Za-z]+$&quot;</code> | <p>The current revision for conditional changes.</p>  |
| <code>frequency</code> | <code>frequency</code> | [GraphBackupFrequency](../shapes/GraphBackupFrequency.md) | Yes | — | — | <p>How often to create a backup.</p>  |
| <code>retentionSeconds</code> | <code>retentionSeconds</code> | [BackupRetentionSeconds](../shapes/BackupRetentionSeconds.md) | Yes | — | range: <code>{&quot;max&quot;:316224000,&quot;min&quot;:60}</code> | <p>How long each new backup is retained, in seconds from its start.</p>  |
| <code>createdAt</code> | <code>createdAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When the schedule was created.</p>  |
| <code>updatedAt</code> | <code>updatedAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When schedule metadata last changed.</p>  |
| <code>configurationUpdatedAt</code> | <code>configurationUpdatedAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When the schedule configuration last changed.</p>  |
| <code>createdBy</code> | <code>createdBy</code> | [Actor](../shapes/Actor.md) | Yes | — | — | <p>Who created the schedule.</p>  |
| <code>updatedBy</code> | <code>updatedBy</code> | [Actor](../shapes/Actor.md) | Yes | — | — | <p>Who last changed the schedule configuration.</p>  |
| <code>nextBackupAt</code> | <code>nextBackupAt</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>The next planned backup time, when scheduled.</p>  |
| <code>disableReason</code> | <code>disableReason</code> | [GraphBackupDisableReason](../shapes/GraphBackupDisableReason.md) | No | — | — | <p>Why the schedule was automatically disabled, when applicable.</p>  |
| <code>lastAttemptAt</code> | <code>lastAttemptAt</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>When the most recent scheduled backup was attempted.</p>  |
| <code>lastBackupId</code> | <code>lastBackupId</code> | [GraphBackupId](../shapes/GraphBackupId.md) | No | — | length: <code>{&quot;max&quot;:40,&quot;min&quot;:35}</code>; pattern: <code>&quot;^gb[_-]([a-z]{3}[0-9]-)?[0-9a-f]{32}$&quot;</code> | <p>The backup from the most recent attempt, if one was created.</p>  |
| <code>lastSuccessfulBackupId</code> | <code>lastSuccessfulBackupId</code> | [GraphBackupId](../shapes/GraphBackupId.md) | No | — | length: <code>{&quot;max&quot;:40,&quot;min&quot;:35}</code>; pattern: <code>&quot;^gb[_-]([a-z]{3}[0-9]-)?[0-9a-f]{32}$&quot;</code> | <p>The most recent successful backup.</p>  |
| <code>lastSuccessfulCapturedAt</code> | <code>lastSuccessfulCapturedAt</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>The capture time of the most recent successful backup.</p>  |
| <code>lastFailureReason</code> | <code>lastFailureReason</code> | [RecoveryFailureReason](../shapes/RecoveryFailureReason.md) | No | — | — | <p>The most recent recorded failure.</p>  |
