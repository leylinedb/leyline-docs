# WriteRejectionReason

<p>Why an accepted write was rejected. A rejected write changed nothing.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>STATEMENT_REFUSED</code> | <code>&quot;statementRefused&quot;</code> | <p>The graph refused the statement when the writer ran it, for example a constraint or limit refused its changes, or the state a revert selected was no longer valid. Inspect the request and the current graph state before submitting a new write with a new <code>clientToken</code>.</p>  |
| <code>INPUT_UNAVAILABLE</code> | <code>&quot;inputUnavailable&quot;</code> | <p>The write's stored request could not be read back, so its statement never ran. Submit it again with a new <code>clientToken</code>.</p>  |
| <code>PROCESSING_EXHAUSTED</code> | <code>&quot;processingExhausted&quot;</code> | <p>The writer could not apply the write within its processing attempts. The statement was not at fault. Submit it again with a new <code>clientToken</code>; if it repeats, contact support with the write id.</p>  |
| <code>CLIENT_TOKEN_REUSED</code> | <code>&quot;clientTokenReused&quot;</code> | <p>The write's <code>clientToken</code> already names a different request, whose outcome the token keeps. Use a new <code>clientToken</code> for a new write.</p>  |
