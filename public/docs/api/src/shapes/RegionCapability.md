# RegionCapability

<p>A role a region plays.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>CONTROL</code> | <code>&quot;control&quot;</code> | <p>Serves the control plane: organizations, members, API keys, roles, graph creation and listing. There is exactly one control region.</p>  |
| <code>GRAPH_HOME</code> | <code>&quot;graphHome&quot;</code> | <p>Graph data can live here. Choose it with <code>homeRegion</code> when creating a graph, or make it an organization's home.</p>  |
