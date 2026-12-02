# ServiceUnavailableReason

<p>Why a complete answer could not be assembled.
This enum is open: new values can be added, so keep a value you do not know.
Handle a reason you do not know using the error type and retry guidance.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>HOME_UNAVAILABLE</code> | <code>&quot;homeUnavailable&quot;</code> | <p>A home holding part of the answer did not respond in time. Nothing partial is returned. Retry after the response's <code>Retry-After</code> delay.</p>  |
| <code>USAGE_INCOMPLETE</code> | <code>&quot;usageIncomplete&quot;</code> | <p>Some recorded usage has no price yet because its day is still being totalled. Nothing partial is returned. Retry after the response's <code>Retry-After</code> delay.</p>  |
