# ListBusiestGraphsInput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization whose resources this request addresses.</p>  |
| <code>startsAfter</code> | <code>startsAfter</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>Only periods starting at or after this instant. Inclusive.</p> <p>Defaults to 24 hours before <code>startsBefore</code>.</p>  |
| <code>startsBefore</code> | <code>startsBefore</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>Only periods starting strictly before this instant. Exclusive.</p> <p>Defaults to now.</p>  |
| <code>sortBy</code> | <code>sortBy</code> | [BusiestGraphSortKey](../shapes/BusiestGraphSortKey.md) | No | — | — | <p>What to rank the graphs by. Defaults to <code>readUnits</code>.</p>  |
| <code>maxResults</code> | <code>maxResults</code> | [BusiestGraphMaxResults](../shapes/BusiestGraphMaxResults.md) | No | — | range: <code>{&quot;max&quot;:25,&quot;min&quot;:1}</code> | <p>The most graphs to return. Defaults to 10.</p>  |
