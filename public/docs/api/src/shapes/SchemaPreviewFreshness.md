# SchemaPreviewFreshness

<p>Whether a schema preview is current for the observed graph state.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>CURRENT</code> | <code>&quot;current&quot;</code> | <p>The observation matches the reported current graph state.</p>  |
| <code>STALE</code> | <code>&quot;stale&quot;</code> | <p>The graph has changed since the observation.</p>  |
| <code>UNKNOWN</code> | <code>&quot;unknown&quot;</code> | <p>Freshness cannot be established.</p>  |
