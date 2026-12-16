# InvitationAssignment

<p>Roles to apply atomically when the invitation is accepted.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>scopeType</code> | <code>scopeType</code> | [RoleScopeType](../shapes/RoleScopeType.md) | Yes | — | — | <p>The type of resource scope covered by this binding.</p>  |
| <code>scopeId</code> | <code>scopeId</code> | [RoleScopeId](../shapes/RoleScopeId.md) | Yes | — | length: <code>{&quot;max&quot;:36,&quot;min&quot;:1}</code>; pattern: <code>&quot;^([*]&#124;[ogh]_[0-9a-hjkmnp-tv-z]{26}&#124;g_[0-9a-hjkmnp-tv-z]{26}_([a-z]{3}-)?[a-z]{3})$&quot;</code> | <p>The organization ID for <code>organization</code>, the graph ID for <code>graph</code>, the history ID for <code>history</code>, or <code>*</code> for <code>allGraphs</code> and <code>allHistories</code>.</p>  |
| <code>roles</code> | <code>roles</code> | [RoleList](../shapes/RoleList.md) | Yes | — | length: <code>{&quot;max&quot;:10,&quot;min&quot;:1}</code> | <p>The complete role set in this scope.</p>  |
