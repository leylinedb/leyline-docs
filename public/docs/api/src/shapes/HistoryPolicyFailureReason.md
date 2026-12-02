# HistoryPolicyFailureReason

<p>Why application failed. Branch on this value, never on a message.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>APPLICATION_TIMED_OUT</code> | <code>&quot;applicationTimedOut&quot;</code> | <p>The request timed out without changing the applied retention.</p>  |
| <code>INTERNAL_ERROR</code> | <code>&quot;internalError&quot;</code> | <p>The service could not apply this effective request.</p>  |
