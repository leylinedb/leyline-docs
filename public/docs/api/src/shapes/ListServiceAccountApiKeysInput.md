# ListServiceAccountApiKeysInput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>serviceAccountId</code> | <code>serviceAccountId</code> | [ServiceAccountId](../shapes/ServiceAccountId.md) | Yes | — | length: <code>{&quot;max&quot;:29,&quot;min&quot;:29}</code>; pattern: <code>&quot;^sa_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The service-assigned identifier of this account.</p>  |
| <code>search</code> | <code>search</code> | [SearchText](../shapes/SearchText.md) | No | — | length: <code>{&quot;max&quot;:128,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\x00-\\x1F\\x7F-\\x9F]+$&quot;</code> | <p>Match the credential name, identifier or hint.</p>  |
| <code>nextToken</code> | <code>nextToken</code> | [NextToken](../shapes/NextToken.md) | No | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9_.-]+$&quot;</code> | <p>The previous page's continuation token.</p>  |
| <code>maxResults</code> | <code>maxResults</code> | [MaxResults](../shapes/MaxResults.md) | No | — | range: <code>{&quot;max&quot;:100,&quot;min&quot;:1}</code> | <p>Page size, up to 100; defaults to 100.</p>  |
