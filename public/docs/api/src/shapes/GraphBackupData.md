# GraphBackupData

<p>A backup's configuration, captured state, progress, and failure details.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>id</code> | <code>id</code> | [GraphBackupId](../shapes/GraphBackupId.md) | Yes | — | length: <code>{&quot;max&quot;:40,&quot;min&quot;:35}</code>; pattern: <code>&quot;^gb[_-]([a-z]{3}[0-9]-)?[0-9a-f]{32}$&quot;</code> | <p>The service-assigned backup identifier.</p>  |
| <code>organizationId</code> | <code>organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>sourceGraphId</code> | <code>sourceGraphId</code> | [GraphId](../shapes/GraphId.md) | Yes | — | length: <code>{&quot;max&quot;:36,&quot;min&quot;:28}</code>; pattern: <code>&quot;^g_[0-9a-hjkmnp-tv-z]{26}(_([a-z]{3}-)?[a-z]{3})?$&quot;</code> | <p>The graph captured by this backup.</p>  |
| <code>sourceRegion</code> | <code>sourceRegion</code> | [GraphHomeRegion](../shapes/GraphHomeRegion.md) | Yes | — | — | <p>The source graph's home region.</p>  |
| <code>additionalRegions</code> | <code>additionalRegions</code> | [AdditionalBackupRegions](../shapes/AdditionalBackupRegions.md) | Yes | — | length: <code>{&quot;max&quot;:8,&quot;min&quot;:null}</code> | <p>Extra destination regions selected when the backup was created.</p>  |
| <code>regionalCopies</code> | <code>regionalCopies</code> | [GraphBackupRegionalCopies](../shapes/GraphBackupRegionalCopies.md) | Yes | — | length: <code>{&quot;max&quot;:8,&quot;min&quot;:null}</code> | <p>The status of each additional regional copy.</p>  |
| <code>sourceGraphName</code> | <code>sourceGraphName</code> | [GraphName](../shapes/GraphName.md) | No | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\s\\x00-\\x1F\\x7F-\\x9F]([^\\x00-\\x1F\\x7F-\\x9F]*[^\\s\\x00-\\x1F\\x7F-\\x9F])?$&quot;</code> | <p>The source graph's recorded name, when available.</p>  |
| <code>origin</code> | <code>origin</code> | [GraphBackupOrigin](../shapes/GraphBackupOrigin.md) | Yes | — | — | <p>Whether the backup was requested directly or scheduled.</p>  |
| <code>status</code> | <code>status</code> | [GraphBackupStatus](../shapes/GraphBackupStatus.md) | Yes | — | — | <p>Whether the backup is usable.</p>  |
| <code>revision</code> | <code>revision</code> | [Revision](../shapes/Revision.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[0-9A-Za-z]+$&quot;</code> | <p>The revision to send with conditional updates or deletion.</p>  |
| <code>createdAt</code> | <code>createdAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When the backup request was accepted.</p>  |
| <code>updatedAt</code> | <code>updatedAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When backup metadata last changed.</p>  |
| <code>createdBy</code> | <code>createdBy</code> | [Actor](../shapes/Actor.md) | No | — | — | <p>Who requested the backup, when available.</p>  |
| <code>schedule</code> | <code>schedule</code> | [GraphBackupScheduleOrigin](../shapes/GraphBackupScheduleOrigin.md) | No | — | — | <p>The schedule configuration that created this automatic backup.</p>  |
| <code>capturedAt</code> | <code>capturedAt</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>When the backed-up graph state was captured.</p>  |
| <code>completedAt</code> | <code>completedAt</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>When backup creation completed.</p>  |
| <code>expiresAt</code> | <code>expiresAt</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>When the backup becomes unavailable for new restores. Absent for no automatic expiry. Use <a href="../operations/API_UpdateGraphBackup.md">UpdateGraphBackup</a> to change the expiration.</p>  |
| <code>sizeBytes</code> | <code>sizeBytes</code> | [RecoveryCount](../shapes/RecoveryCount.md) | No | — | range: <code>{&quot;max&quot;:9007199254740991,&quot;min&quot;:0}</code> | <p>The captured backup size in bytes, when measured.</p>  |
| <code>nodeCount</code> | <code>nodeCount</code> | [RecoveryCount](../shapes/RecoveryCount.md) | No | — | range: <code>{&quot;max&quot;:9007199254740991,&quot;min&quot;:0}</code> | <p>Nodes in the captured graph state.</p>  |
| <code>edgeCount</code> | <code>edgeCount</code> | [RecoveryCount](../shapes/RecoveryCount.md) | No | — | range: <code>{&quot;max&quot;:9007199254740991,&quot;min&quot;:0}</code> | <p>Relationships in the captured graph state.</p>  |
| <code>progress</code> | <code>progress</code> | [GraphBackupProgress](../shapes/GraphBackupProgress.md) | No | — | — | <p>Progress while backup work is running.</p>  |
| <code>failureReason</code> | <code>failureReason</code> | [RecoveryFailureReason](../shapes/RecoveryFailureReason.md) | No | — | — | <p>Why the backup attempt failed, when reported.</p>  |
| <code>generation</code> | <code>generation</code> | [RecoveryCount](../shapes/RecoveryCount.md) | No | — | range: <code>{&quot;max&quot;:9007199254740991,&quot;min&quot;:0}</code> | <p>The graph generation captured by the backup.</p>  |
