# ListGraphBackupsInput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>sourceGraphId</code> | <code>sourceGraphId</code> | [GraphId](../shapes/GraphId.md) | No | — | length: <code>{&quot;max&quot;:36,&quot;min&quot;:28}</code>; pattern: <code>&quot;^g_[0-9a-hjkmnp-tv-z]{26}(_([a-z]{3}-)?[a-z]{3})?$&quot;</code> | <p>The graph captured by this backup.</p>  |
| <code>scheduleId</code> | <code>scheduleId</code> | [GraphBackupScheduleId](../shapes/GraphBackupScheduleId.md) | No | — | length: <code>{&quot;max&quot;:41,&quot;min&quot;:36}</code>; pattern: <code>&quot;^gbs[_-]([a-z]{3}[0-9]-)?[0-9a-f]{32}$&quot;</code> | <p>Return only backups created by this schedule.</p>  |
| <code>origin</code> | <code>origin</code> | [GraphBackupOrigin](../shapes/GraphBackupOrigin.md) | No | — | — | <p>Whether the backup was requested directly or scheduled.</p>  |
| <code>status</code> | <code>status</code> | [GraphBackupStatuses](../shapes/GraphBackupStatuses.md) | No | — | length: <code>{&quot;max&quot;:5,&quot;min&quot;:null}</code> | <p>Return only entries in one of these states. Omit to include all states.</p>  |
| <code>createdAfter</code> | <code>createdAfter</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>Only items created at or after this instant (inclusive). Bounds are compared at millisecond precision.</p>  |
| <code>createdBefore</code> | <code>createdBefore</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>Only items created before this instant (exclusive). Must be later than <code>createdAfter</code>: the two select the half-open range <code>[createdAfter, createdBefore)</code>.</p>  |
| <code>nextToken</code> | <code>nextToken</code> | [NextToken](../shapes/NextToken.md) | No | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9_.-]+$&quot;</code> | <p>The token from the previous response. Keep other filters unchanged. Omit it to start from the first page.</p>  |
| <code>maxResults</code> | <code>maxResults</code> | [MaxResults](../shapes/MaxResults.md) | No | — | range: <code>{&quot;max&quot;:100,&quot;min&quot;:1}</code> | <p>The maximum number of results to return on this page.</p>  |
