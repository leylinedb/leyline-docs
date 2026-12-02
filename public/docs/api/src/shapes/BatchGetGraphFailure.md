# BatchGetGraphFailure

<p>One graph the request named but the response does not return.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>graphId</code> | <code>graphId</code> | [GraphId](../shapes/GraphId.md) | Yes | — | length: <code>{&quot;max&quot;:36,&quot;min&quot;:28}</code>; pattern: <code>&quot;^g_[0-9a-hjkmnp-tv-z]{26}(_([a-z]{3}-)?[a-z]{3})?$&quot;</code> | <p>The requested graph identifier.</p>  |
| <code>code</code> | <code>code</code> | [BatchGetGraphFailureCode](../shapes/BatchGetGraphFailureCode.md) | Yes | — | — | <p>Why the graph was not returned.</p>  |
| <code>message</code> | <code>message</code> | [ErrorMessage](../shapes/ErrorMessage.md) | Yes | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code> | <p>A human-readable failure description. Use code for handling.</p>  |
