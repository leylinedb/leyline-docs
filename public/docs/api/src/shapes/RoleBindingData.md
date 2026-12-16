# RoleBindingData

<p>One principal's roles inside one scope.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>principalType</code> | <code>principalType</code> | [PrincipalType](../shapes/PrincipalType.md) | Yes | — | — | <p>The principal kind, including retired API keys in historical bindings.</p>  |
| <code>principalId</code> | <code>principalId</code> | [PrincipalId](../shapes/PrincipalId.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9][A-Za-z0-9_-]*$&quot;</code> | <p>The principal identifier recorded by this binding.</p>  |
| <code>scopeType</code> | <code>scopeType</code> | [RoleScopeType](../shapes/RoleScopeType.md) | Yes | — | — | <p>The type of resource scope covered by this binding.</p>  |
| <code>scopeId</code> | <code>scopeId</code> | [RoleScopeId](../shapes/RoleScopeId.md) | Yes | — | length: <code>{&quot;max&quot;:36,&quot;min&quot;:1}</code>; pattern: <code>&quot;^([*]&#124;[ogh]_[0-9a-hjkmnp-tv-z]{26}&#124;g_[0-9a-hjkmnp-tv-z]{26}_([a-z]{3}-)?[a-z]{3})$&quot;</code> | <p>The organization ID for <code>organization</code>, the graph ID for <code>graph</code>, the history ID for <code>history</code>, or <code>*</code> for <code>allGraphs</code> and <code>allHistories</code>.</p>  |
| <code>graphName</code> | <code>graphName</code> | [GraphName](../shapes/GraphName.md) | No | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\s\\x00-\\x1F\\x7F-\\x9F]([^\\x00-\\x1F\\x7F-\\x9F]*[^\\s\\x00-\\x1F\\x7F-\\x9F])?$&quot;</code> | <p>For a <code>graph</code> scope, the graph's current name, or the name it had when it was deleted. Absent for other scopes and when the graph's record is gone.</p>  |
| <code>graphStatus</code> | <code>graphStatus</code> | [GraphStatus](../shapes/GraphStatus.md) | No | — | — | <p>For a <code>graph</code> scope, whether the graph still exists. Present exactly when <code>graphName</code> is.</p>  |
| <code>roles</code> | <code>roles</code> | [RoleList](../shapes/RoleList.md) | Yes | — | length: <code>{&quot;max&quot;:10,&quot;min&quot;:1}</code> | <p>The complete role set in this scope.</p>  |
| <code>revision</code> | <code>revision</code> | [Revision](../shapes/Revision.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[0-9A-Za-z]+$&quot;</code> | <p>An opaque revision that changes whenever this binding is replaced.</p>  |
| <code>createdAt</code> | <code>createdAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When the binding was created.</p>  |
| <code>updatedAt</code> | <code>updatedAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When the binding last changed.</p>  |
