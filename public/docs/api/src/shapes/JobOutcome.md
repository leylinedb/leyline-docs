# JobOutcome

<p>How a job ended. Each is the terminal outcome: <code>succeeded</code> when the work
finished, <code>failed</code> when it stopped without completing, and <code>cancelled</code> when
the caller cancelled it.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>SUCCEEDED</code> | <code>&quot;succeeded&quot;</code> | <p>The job finished successfully.</p>  |
| <code>FAILED</code> | <code>&quot;failed&quot;</code> | <p>The job failed.</p>  |
| <code>CANCELLED</code> | <code>&quot;cancelled&quot;</code> | <p>The job was cancelled: an import, a query job, a history query job or an algorithm run its caller cancels, or an import whose graph is deleted while it is live.</p>  |
