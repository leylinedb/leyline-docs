# RoleScopeType

<p>The boundary inside which the roles apply.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>ORGANIZATION</code> | <code>&quot;organization&quot;</code> | <p>The organization itself: membership, keys, usage, audit and ownership.</p>  |
| <code>ALL_GRAPHS</code> | <code>&quot;allGraphs&quot;</code> | <p>Every graph in the organization, including graphs created later.</p>  |
| <code>GRAPH</code> | <code>&quot;graph&quot;</code> | <p>One named graph.</p>  |
| <code>ALL_HISTORIES</code> | <code>&quot;allHistories&quot;</code> | <p>Every retained history in the organization, including future histories.</p>  |
| <code>HISTORY</code> | <code>&quot;history&quot;</code> | <p>One retained history incarnation. Independent of source graph grants.</p>  |
