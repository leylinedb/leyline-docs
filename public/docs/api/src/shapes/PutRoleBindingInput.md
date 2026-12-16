# PutRoleBindingInput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>principalType</code> | <code>principalType</code> | [PrincipalType](../shapes/PrincipalType.md) | Yes | — | — | <p>The principal kind, including retired API keys in historical bindings.</p>  |
| <code>principalId</code> | <code>principalId</code> | [PrincipalId](../shapes/PrincipalId.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9][A-Za-z0-9_-]*$&quot;</code> | <p>The principal identifier recorded by this binding.</p>  |
| <code>scopeType</code> | <code>scopeType</code> | [RoleScopeType](../shapes/RoleScopeType.md) | Yes | — | — | <p>The type of resource scope covered by this binding.</p>  |
| <code>scopeId</code> | <code>scopeId</code> | [RoleScopeId](../shapes/RoleScopeId.md) | Yes | — | length: <code>{&quot;max&quot;:36,&quot;min&quot;:1}</code>; pattern: <code>&quot;^([*]&#124;[ogh]_[0-9a-hjkmnp-tv-z]{26}&#124;g_[0-9a-hjkmnp-tv-z]{26}_([a-z]{3}-)?[a-z]{3})$&quot;</code> | <p>The organization ID for <code>organization</code>, the graph ID for <code>graph</code>, the history ID for <code>history</code>, or <code>*</code> for <code>allGraphs</code> and <code>allHistories</code>.</p>  |
| <code>roles</code> | <code>roles</code> | [RoleList](../shapes/RoleList.md) | Yes | — | length: <code>{&quot;max&quot;:10,&quot;min&quot;:1}</code> | <p>The complete role set in this scope.</p>  |
| <code>expectedRevision</code> | <code>expectedRevision</code> | [Revision](../shapes/Revision.md) | No | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[0-9A-Za-z]+$&quot;</code> | <p>The binding's revision as last read, or <code>0</code> for no binding. A value that is not current returns ConflictException; read again and reconcile before a new request. Omit it to replace unconditionally.</p>  |
