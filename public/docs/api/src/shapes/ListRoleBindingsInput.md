# ListRoleBindingsInput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>principalType</code> | <code>principalType</code> | [PrincipalType](../shapes/PrincipalType.md) | No | — | — | <p>The principal type to filter or address. Supply principalId with it.</p>  |
| <code>principalId</code> | <code>principalId</code> | [PrincipalId](../shapes/PrincipalId.md) | No | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9][A-Za-z0-9_-]*$&quot;</code> | <p>The principal identifier, typically a user or service account. Supply <code>principalType</code> with it.</p>  |
| <code>scopeType</code> | <code>scopeType</code> | [RoleScopeType](../shapes/RoleScopeType.md) | No | — | — | <p>The scope type to filter by. Supply scopeId with it.</p>  |
| <code>scopeId</code> | <code>scopeId</code> | [RoleScopeId](../shapes/RoleScopeId.md) | No | — | length: <code>{&quot;max&quot;:36,&quot;min&quot;:1}</code>; pattern: <code>&quot;^([*]&#124;[ogh]_[0-9a-hjkmnp-tv-z]{26}&#124;g_[0-9a-hjkmnp-tv-z]{26}_([a-z]{3}-)?[a-z]{3})$&quot;</code> | <p>The scope identifier to filter by. Supply scopeType with it.</p>  |
| <code>nextToken</code> | <code>nextToken</code> | [NextToken](../shapes/NextToken.md) | No | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9_.-]+$&quot;</code> | <p>The token from the previous response. Keep other filters unchanged. Omit it to start from the first page.</p>  |
| <code>maxResults</code> | <code>maxResults</code> | [MaxResults](../shapes/MaxResults.md) | No | — | range: <code>{&quot;max&quot;:100,&quot;min&quot;:1}</code> | <p>The maximum number of results to return on this page.</p>  |
