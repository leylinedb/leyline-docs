# GraphRestoreJobData

<p>A restore job's source, target, progress, result, and failure details.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>id</code> | <code>id</code> | [GraphRestoreJobId](../shapes/GraphRestoreJobId.md) | Yes | — | length: <code>{&quot;max&quot;:36,&quot;min&quot;:36}</code>; pattern: <code>&quot;^grj[_-][0-9a-f]{32}$&quot;</code> | <p>The service-assigned restore job identifier.</p>  |
| <code>organizationId</code> | <code>organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>source</code> | <code>source</code> | [GraphRestoreSource](../shapes/GraphRestoreSource.md) | Yes | — | — | <p>The backup or retained history selected for restoration.</p>  |
| <code>resolvedReadView</code> | <code>resolvedReadView</code> | [ResolvedGraphReadView](../shapes/ResolvedGraphReadView.md) | No | — | — | <p>History sources only: the exact retained commit the source's <code>readView</code> selected when the job was admitted. A timestamp resolves once; retries and the restore itself never reinterpret it.</p>  |
| <code>targetGraphName</code> | <code>targetGraphName</code> | [GraphName](../shapes/GraphName.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\s\\x00-\\x1F\\x7F-\\x9F]([^\\x00-\\x1F\\x7F-\\x9F]*[^\\s\\x00-\\x1F\\x7F-\\x9F])?$&quot;</code> | <p>The name reserved for the restored graph.</p>  |
| <code>targetHomeRegion</code> | <code>targetHomeRegion</code> | [GraphHomeRegion](../shapes/GraphHomeRegion.md) | Yes | — | — | <p>The home region of the restored graph.</p>  |
| <code>status</code> | <code>status</code> | [GraphRestoreJobStatus](../shapes/GraphRestoreJobStatus.md) | Yes | — | — | <p>The restore's current state.</p>  |
| <code>createdAt</code> | <code>createdAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When the restore was accepted.</p>  |
| <code>updatedAt</code> | <code>updatedAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When the restore state last changed.</p>  |
| <code>createdBy</code> | <code>createdBy</code> | [Actor](../shapes/Actor.md) | Yes | — | — | <p>Who requested the restore.</p>  |
| <code>completedAt</code> | <code>completedAt</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>When the restore finished.</p>  |
| <code>restoredBytes</code> | <code>restoredBytes</code> | [RecoveryCount](../shapes/RecoveryCount.md) | No | — | range: <code>{&quot;max&quot;:9007199254740991,&quot;min&quot;:0}</code> | <p>The number of bytes restored, when available.</p>  |
| <code>result</code> | <code>result</code> | [GraphRestoreResult](../shapes/GraphRestoreResult.md) | No | — | — | <p>The new graph and carried configuration after success.</p>  |
| <code>progress</code> | <code>progress</code> | [GraphRestoreProgress](../shapes/GraphRestoreProgress.md) | No | — | — | <p>Progress while the restore runs.</p>  |
| <code>failureReason</code> | <code>failureReason</code> | [RecoveryFailureReason](../shapes/RecoveryFailureReason.md) | No | — | — | <p>Why the restore failed.</p>  |
| <code>targetGraphId</code> | <code>targetGraphId</code> | [GraphId](../shapes/GraphId.md) | No | — | length: <code>{&quot;max&quot;:36,&quot;min&quot;:28}</code>; pattern: <code>&quot;^g_[0-9a-hjkmnp-tv-z]{26}(_([a-z]{3}-)?[a-z]{3})?$&quot;</code> | <p>The graph id reserved at admission. <a href="../operations/API_GetGraph.md">GetGraph</a> returns 404 for this id until the job has succeeded. Older jobs may omit it.</p>  |
