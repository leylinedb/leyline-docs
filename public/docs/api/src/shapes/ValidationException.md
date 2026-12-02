# ValidationException

<p>Something about the request itself is wrong, and repeating it unchanged
will fail the same way.</p>
<p><code>reason</code> says which kind of problem it was, and <code>fieldList</code> names the
offending input where one field is to blame. A query that does not parse
arrives here too: a syntax error is a problem with the request, not with
the graph.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>requestId</code> | <code>requestId</code> | [RequestId](../shapes/RequestId.md) | No | — | length: <code>{&quot;max&quot;:128,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[!-~]+$&quot;</code> | <p>Identifies this request, for support and for correlating your own logs with ours. Quote it when reporting a problem.</p>  |
| <code>message</code> | <code>message</code> | [ErrorMessage](../shapes/ErrorMessage.md) | Yes | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code> | <p>What went wrong, in plain language. Written for people to read — do not match on it in code; use <code>reason</code> and <code>fieldList</code> instead.</p>  |
| <code>reason</code> | <code>reason</code> | [ValidationExceptionReason](../shapes/ValidationExceptionReason.md) | Yes | — | — | <p>The kind of validation failure, for branching in code.</p>  |
| <code>fieldList</code> | <code>fieldList</code> | [ValidationExceptionFieldList](../shapes/ValidationExceptionFieldList.md) | No | — | length: <code>{&quot;max&quot;:100,&quot;min&quot;:1}</code> | <p>The inputs that failed validation, where the problem can be traced to specific fields. Absent when it cannot.</p>  |
| <code>writeId</code> | <code>writeId</code> | [WriteId](../shapes/WriteId.md) | No | — | length: <code>{&quot;max&quot;:128,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9][A-Za-z0-9_-]*$&quot;</code> | <p>Set when a write that was accepted and then waited for is rejected: call <a href="../operations/API_GetWrite.md">GetWrite</a> with it for the <code>rejectionReason</code> and the units the write was billed. Absent for every other refusal.</p>  |
