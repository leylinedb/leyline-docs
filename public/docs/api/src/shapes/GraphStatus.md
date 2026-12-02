# GraphStatus

<p>Whether the graph a record names still exists.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>ACTIVE</code> | <code>&quot;active&quot;</code> | <p>The graph exists, or is still being created.</p>  |
| <code>DELETED</code> | <code>&quot;deleted&quot;</code> | <p>The graph was deleted. Its name is the one it had then, which a later graph may since have taken.</p>  |
