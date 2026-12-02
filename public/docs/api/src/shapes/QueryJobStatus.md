# QueryJobStatus

<p>The state of a query job. <code>succeeded</code>, <code>failed</code> and <code>cancelled</code> are
terminal.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>QUEUED</code> | <code>&quot;queued&quot;</code> | <p>The job is accepted and waiting to run.</p>  |
| <code>RUNNING</code> | <code>&quot;running&quot;</code> | <p>The job is executing.</p>  |
| <code>SUCCEEDED</code> | <code>&quot;succeeded&quot;</code> | <p>The result is committed and available.</p>  |
| <code>FAILED</code> | <code>&quot;failed&quot;</code> | <p>The job stopped without a successful result. Read failureReason.</p>  |
| <code>CANCELLED</code> | <code>&quot;cancelled&quot;</code> | <p><a href="../operations/API_CancelQueryJob.md">CancelQueryJob</a> stopped the job. It has no result and no failureReason.</p>  |
