# ListGraphsInput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>groupId</code> | <code>groupId</code> | [GraphGroupId](../shapes/GraphGroupId.md) | No | — | length: <code>{&quot;max&quot;:29,&quot;min&quot;:29}</code>; pattern: <code>&quot;^gg_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>Return only graphs in this group. Recent membership changes can take time to appear.</p>  |
| <code>ungroupedOnly</code> | <code>ungroupedOnly</code> | [FilterFlag](../shapes/FilterFlag.md) | No | — | — | <p>Return only graphs without a group. Cannot be combined with groupId.</p>  |
| <code>search</code> | <code>search</code> | [SearchText](../shapes/SearchText.md) | No | — | length: <code>{&quot;max&quot;:128,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\x00-\\x1F\\x7F-\\x9F]+$&quot;</code> | <p>Words ANDed across graph id, name, description and observed labels. Each word matches a word it equals or begins, ignoring case and accents (<code>cafe</code> finds <code>Café</code>); a word of four or more characters also matches one typo away. At most eight distinct words. Punctuation separates words; a search with no word in it, blank or punctuation only, is invalid. Omit it to list without searching.</p>  |
| <code>pinnedOnly</code> | <code>pinnedOnly</code> | [FilterFlag](../shapes/FilterFlag.md) | No | — | — | <p>Search only the signed-in user's saved organization pins. API keys cannot enable this. A pin revision change invalidates continuation; pin-read failures never mean empty pins.</p>  |
| <code>nextToken</code> | <code>nextToken</code> | [NextToken](../shapes/NextToken.md) | No | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9_.-]+$&quot;</code> | <p>The token from the previous response. Keep other filters unchanged. Omit it to start from the first page.</p>  |
| <code>maxResults</code> | <code>maxResults</code> | [MaxResults](../shapes/MaxResults.md) | No | — | range: <code>{&quot;max&quot;:100,&quot;min&quot;:1}</code> | <p>Number of eligible graphs to return, unless fewer remain. Up to 100. Defaults to 100.</p>  |
