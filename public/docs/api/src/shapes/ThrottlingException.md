# ThrottlingException

<p>The request exceeded a temporary rate or concurrency limit, or service
capacity is temporarily unavailable.</p>
<p>Follow <code>retryAfterSeconds</code> when present and retry with jittered backoff.
For writes, preserve the original <code>clientToken</code> and inputs.
<code>quotaCode</code> identifies a limit when available; it can be absent.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>requestId</code> | <code>requestId</code> | [RequestId](../shapes/RequestId.md) | No | — | length: <code>{&quot;max&quot;:128,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[!-~]+$&quot;</code> | <p>Identifies this request, for support and for correlating your own logs with ours. Quote it when reporting a problem.</p>  |
| <code>message</code> | <code>message</code> | [ErrorMessage](../shapes/ErrorMessage.md) | Yes | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code> | <p>A human-readable description. Handle the error by its type and structured fields.</p>  |
| <code>quotaCode</code> | <code>quotaCode</code> | [QuotaCode](../shapes/QuotaCode.md) | No | — | — | <p>Names the specific limit that was reached.</p>  |
| <code>retryAfterSeconds</code> | <code>retryAfterSeconds</code> | [RetryAfterSeconds](../shapes/RetryAfterSeconds.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:1}</code> | <p>How long to wait before trying again, in seconds.</p>  |
