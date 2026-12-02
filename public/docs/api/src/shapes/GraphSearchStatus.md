# GraphSearchStatus

<p>Whether metadata for graph search is available.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>READY</code> | <code>&quot;ready&quot;</code> | <p>Search metadata is available, though recent changes can still be pending.</p>  |
| <code>PENDING</code> | <code>&quot;pending&quot;</code> | <p>Search metadata is still being prepared.</p>  |
| <code>UNAVAILABLE</code> | <code>&quot;unavailable&quot;</code> | <p>Search metadata is unavailable.</p>  |
