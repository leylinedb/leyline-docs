# RoleScopeId

<p>The identifier of the role binding's scope. Use the organization,
graph, or history identifier for that scope. Use <code>*</code> for
<code>allGraphs</code> or <code>allHistories</code>.</p>

Type: <code>string</code>.

Constraints: length: <code>{&quot;max&quot;:36,&quot;min&quot;:1}</code>; pattern: <code>&quot;^([*]&#124;[ogh]_[0-9a-hjkmnp-tv-z]{26}&#124;g_[0-9a-hjkmnp-tv-z]{26}_([a-z]{3}-)?[a-z]{3})$&quot;</code>.
