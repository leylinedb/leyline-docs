# AuditSearchStatus

<p>The current state of an audit search.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>RUNNING</code> | <code>&quot;running&quot;</code> | <p>The search is running; results are not complete.</p>  |
| <code>SUCCEEDED</code> | <code>&quot;succeeded&quot;</code> | <p>The search completed; results can be paged until expiration.</p>  |
| <code>FAILED</code> | <code>&quot;failed&quot;</code> | <p>The search stopped. Read failureReason and start a new search.</p>  |
