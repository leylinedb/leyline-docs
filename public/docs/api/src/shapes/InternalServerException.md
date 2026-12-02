# InternalServerException

<p>Leyline could not complete or confirm the request. A change might
already have taken effect.</p>
<p>Retry reads after any <code>Retry-After</code> delay. For a change with a
<code>clientToken</code>, preserve the original token and inputs. For other changes,
check current state and follow the operation's retry guidance.
Include <code>requestId</code> when contacting support.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>requestId</code> | <code>requestId</code> | [RequestId](../shapes/RequestId.md) | No | — | length: <code>{&quot;max&quot;:128,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[!-~]+$&quot;</code> | <p>Identifies this request, for support and for correlating your own logs with ours. Quote it when reporting a problem.</p>  |
| <code>message</code> | <code>message</code> | [ErrorMessage](../shapes/ErrorMessage.md) | Yes | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code> | <p>A human-readable description. Handle the error by its type and structured fields.</p>  |
| <code>retryAfterSeconds</code> | <code>retryAfterSeconds</code> | [RetryAfterSeconds](../shapes/RetryAfterSeconds.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:1}</code> | <p>How long to wait before trying again, in seconds.</p>  |
