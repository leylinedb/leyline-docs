# ListGraphHistoriesInput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>sourceGraphId</code> | <code>sourceGraphId</code> | [GraphId](../shapes/GraphId.md) | No | — | length: <code>{&quot;max&quot;:36,&quot;min&quot;:28}</code>; pattern: <code>&quot;^g_[0-9a-hjkmnp-tv-z]{26}(_([a-z]{3}-)?[a-z]{3})?$&quot;</code> | <p>Only the history of this graph. A deleted graph's id still selects its retained history; an unknown id selects nothing.</p>  |
| <code>status</code> | <code>status</code> | [GraphHistoryStatuses](../shapes/GraphHistoryStatuses.md) | No | — | length: <code>{&quot;max&quot;:3,&quot;min&quot;:null}</code> | <p>Only histories in one of these states. Repeat the parameter for each; omitted, <code>active</code> and <code>retired</code> histories are listed. Ask for <code>expired</code> to see histories that have not been removed yet.</p>  |
| <code>maxResults</code> | <code>maxResults</code> | [MaxResults](../shapes/MaxResults.md) | No | — | range: <code>{&quot;max&quot;:100,&quot;min&quot;:1}</code> | <p>The maximum number of results to return on this page.</p>  |
| <code>nextToken</code> | <code>nextToken</code> | [NextToken](../shapes/NextToken.md) | No | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9_.-]+$&quot;</code> | <p>The token from the previous response. Keep other filters unchanged. Omit it to start from the first page.</p>  |
