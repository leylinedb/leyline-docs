# WriteStatus

<p>The state of an accepted write. <code>succeeded</code> and <code>rejected</code> are terminal.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>QUEUED</code> | <code>&quot;queued&quot;</code> | <p>No committed outcome is available yet.</p>  |
| <code>SUCCEEDED</code> | <code>&quot;succeeded&quot;</code> | <p>The writer applied the statement, including successful no-ops.</p>  |
| <code>REJECTED</code> | <code>&quot;rejected&quot;</code> | <p>The write was rejected and changed nothing. <code>rejectionReason</code> says why. Inspect the request and current graph state before submitting a new logical write with a new <code>clientToken</code>.</p>  |
