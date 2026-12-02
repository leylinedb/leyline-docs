# ListGraphRestoreJobsInput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>backupId</code> | <code>backupId</code> | [GraphBackupId](../shapes/GraphBackupId.md) | No | — | length: <code>{&quot;max&quot;:40,&quot;min&quot;:35}</code>; pattern: <code>&quot;^gb[_-]([a-z]{3}[0-9]-)?[0-9a-f]{32}$&quot;</code> | <p>Only restores of this backup.</p>  |
| <code>historyId</code> | <code>historyId</code> | [GraphHistoryId](../shapes/GraphHistoryId.md) | No | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^h_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>Only restores of this retained history.</p>  |
| <code>targetGraphName</code> | <code>targetGraphName</code> | [GraphName](../shapes/GraphName.md) | No | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\s\\x00-\\x1F\\x7F-\\x9F]([^\\x00-\\x1F\\x7F-\\x9F]*[^\\s\\x00-\\x1F\\x7F-\\x9F])?$&quot;</code> | <p>The name reserved for the restored graph.</p>  |
| <code>status</code> | <code>status</code> | [GraphRestoreJobStatuses](../shapes/GraphRestoreJobStatuses.md) | No | — | length: <code>{&quot;max&quot;:4,&quot;min&quot;:null}</code> | <p>Return only entries in one of these states. Omit to include all states.</p>  |
| <code>createdAfter</code> | <code>createdAfter</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>Only items created at or after this instant (inclusive).</p>  |
| <code>createdBefore</code> | <code>createdBefore</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>Only items created before this instant (exclusive). Must be later than <code>createdAfter</code>: the two select the half-open range <code>[createdAfter, createdBefore)</code>.</p>  |
| <code>nextToken</code> | <code>nextToken</code> | [NextToken](../shapes/NextToken.md) | No | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9_.-]+$&quot;</code> | <p>The token from the previous response. Keep other filters unchanged. Omit it to start from the first page.</p>  |
| <code>maxResults</code> | <code>maxResults</code> | [MaxResults](../shapes/MaxResults.md) | No | — | range: <code>{&quot;max&quot;:100,&quot;min&quot;:1}</code> | <p>The maximum number of results to return on this page.</p>  |
