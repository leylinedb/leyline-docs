# GraphBackupScheduleOrigin

<p>The schedule and configuration that created an automatic backup.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>id</code> | <code>id</code> | [GraphBackupScheduleId](../shapes/GraphBackupScheduleId.md) | Yes | — | length: <code>{&quot;max&quot;:41,&quot;min&quot;:36}</code>; pattern: <code>&quot;^gbs[_-]([a-z]{3}[0-9]-)?[0-9a-f]{32}$&quot;</code> | <p>The service-assigned schedule identifier.</p>  |
| <code>revision</code> | <code>revision</code> | [Revision](../shapes/Revision.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[0-9A-Za-z]+$&quot;</code> | <p>The schedule revision in effect when this backup started.</p>  |
| <code>scheduledAt</code> | <code>scheduledAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>The scheduled time for this backup attempt.</p>  |
| <code>retentionSeconds</code> | <code>retentionSeconds</code> | [BackupRetentionSeconds](../shapes/BackupRetentionSeconds.md) | Yes | — | range: <code>{&quot;max&quot;:316224000,&quot;min&quot;:60}</code> | <p>How long each new backup is retained, in seconds from its start.</p>  |
