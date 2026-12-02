# GetGraphMetricsInput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>graphId</code> | <code>graphId</code> | [GraphId](../shapes/GraphId.md) | Yes | — | length: <code>{&quot;max&quot;:36,&quot;min&quot;:28}</code>; pattern: <code>&quot;^g_[0-9a-hjkmnp-tv-z]{26}(_([a-z]{3}-)?[a-z]{3})?$&quot;</code> | <p>The service-assigned graph identifier.</p>  |
| <code>startsAfter</code> | <code>startsAfter</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>Only periods starting at or after this instant. Inclusive.</p> <p>Defaults to 24 hours before <code>startsBefore</code>.</p>  |
| <code>startsBefore</code> | <code>startsBefore</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>Only periods starting strictly before this instant. Exclusive, so adjacent windows neither overlap nor leave gaps.</p> <p>Defaults to now.</p>  |
| <code>periodSeconds</code> | <code>periodSeconds</code> | [MetricPeriodSeconds](../shapes/MetricPeriodSeconds.md) | No | — | range: <code>{&quot;max&quot;:3600,&quot;min&quot;:300}</code> | <p>Defaults to 300 for a window of two days or less that still has five-minute periods kept, and to 3600 otherwise.</p>  |
| <code>nextToken</code> | <code>nextToken</code> | [NextToken](../shapes/NextToken.md) | No | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9_.-]+$&quot;</code> | <p>The token from the previous response. Keep other filters unchanged. Omit it to start from the first page.</p>  |
| <code>maxResults</code> | <code>maxResults</code> | [MetricMaxResults](../shapes/MetricMaxResults.md) | No | — | range: <code>{&quot;max&quot;:2016,&quot;min&quot;:1}</code> | <p>The maximum number of results to return on this page.</p>  |
