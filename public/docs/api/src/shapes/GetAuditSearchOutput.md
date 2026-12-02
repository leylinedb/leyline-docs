# GetAuditSearchOutput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>search</code> | <code>search</code> | [AuditSearchData](../shapes/AuditSearchData.md) | Yes | — | — | <p>The audit search's current state and expiration.</p>  |
| <code>events</code> | <code>events</code> | [AuditEventList](../shapes/AuditEventList.md) | Yes | — | length: <code>{&quot;max&quot;:100,&quot;min&quot;:null}</code> | <p>Audit events returned on this page.</p>  |
| <code>totalMatches</code> | <code>totalMatches</code> | [Count](../shapes/Count.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Exact number of matching events. Present once the search succeeds, except for a search whose stored results predate the current result format, which omits it.</p>  |
| <code>bucketSizeSeconds</code> | <code>bucketSizeSeconds</code> | [AuditBucketSizeSeconds](../shapes/AuditBucketSizeSeconds.md) | No | — | range: <code>{&quot;max&quot;:604800,&quot;min&quot;:60}</code> | <p>The actual width used for <code>buckets</code>, when the search requested a timeline summary.</p>  |
| <code>buckets</code> | <code>buckets</code> | [AuditTimelineBucketList](../shapes/AuditTimelineBucketList.md) | No | — | length: <code>{&quot;max&quot;:500,&quot;min&quot;:null}</code> | <p>Filter-consistent timeline counts, present when requested and once the search succeeds.</p>  |
| <code>nextToken</code> | <code>nextToken</code> | [NextToken](../shapes/NextToken.md) | No | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9_.-]+$&quot;</code> | <p>Present when more results remain. Pass it into the next request; absent on the last page.</p>  |
| <code>retryAfterSeconds</code> | <code>retryAfterSeconds</code> | [RetryAfterSeconds](../shapes/RetryAfterSeconds.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:1}</code> | <p>Suggested polling delay, in whole seconds. Absent once the work is terminal.</p>  |
