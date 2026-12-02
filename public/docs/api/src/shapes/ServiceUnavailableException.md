# ServiceUnavailableException

<p>A home holding part of the answer did not respond in time. Nothing
partial is returned. Retry the request after the <code>Retry-After</code> delay.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>requestId</code> | <code>requestId</code> | [RequestId](../shapes/RequestId.md) | No | — | length: <code>{&quot;max&quot;:128,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[!-~]+$&quot;</code> | <p>Identifies this request when contacting support.</p>  |
| <code>message</code> | <code>message</code> | [ErrorMessage](../shapes/ErrorMessage.md) | Yes | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code> | <p>A human-readable description. Handle the error by its type and reason.</p>  |
| <code>reason</code> | <code>reason</code> | [ServiceUnavailableReason](../shapes/ServiceUnavailableReason.md) | Yes | — | — | <p>Why the complete answer is unavailable.</p>  |
| <code>retryAfterSeconds</code> | <code>retryAfterSeconds</code> | [RetryAfterSeconds](../shapes/RetryAfterSeconds.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:1}</code> | <p>How long to wait before retrying, in seconds.</p>  |
