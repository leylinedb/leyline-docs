# AuditSearchFailureReason

<p>Why an audit search failed. Branch on this, never on a message.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>START_FAILED</code> | <code>&quot;startFailed&quot;</code> | <p>The search could not be started. Start a new one.</p>  |
| <code>SEARCH_FAILED</code> | <code>&quot;searchFailed&quot;</code> | <p>The search started but did not complete. Start a new one.</p>  |
| <code>DEADLINE_EXCEEDED</code> | <code>&quot;deadlineExceeded&quot;</code> | <p>The search had not finished by <code>deadlineAt</code> and was stopped. Narrow the time range or the filters and start a new search.</p>  |
| <code>INTERNAL_ERROR</code> | <code>&quot;internalError&quot;</code> | <p>The query could no longer be read, or a stored failure has no known reason. Start a new search; if it repeats, contact support with its id.</p>  |
