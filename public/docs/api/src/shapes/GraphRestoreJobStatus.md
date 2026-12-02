# GraphRestoreJobStatus

<p>The state of a restore job. succeeded and failed are terminal.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>QUEUED</code> | <code>&quot;queued&quot;</code> | <p>The restore is accepted and waiting to run.</p>  |
| <code>RUNNING</code> | <code>&quot;running&quot;</code> | <p>The restore is in progress.</p>  |
| <code>SUCCEEDED</code> | <code>&quot;succeeded&quot;</code> | <p>The restored graph is available.</p>  |
| <code>FAILED</code> | <code>&quot;failed&quot;</code> | <p>The restore failed. Read failureReason for the cause.</p>  |
