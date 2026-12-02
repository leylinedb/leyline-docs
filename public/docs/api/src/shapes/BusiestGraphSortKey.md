# BusiestGraphSortKey

<p>What to rank graphs by. Ties are broken by graph id.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>READ_UNITS</code> | <code>&quot;readUnits&quot;</code> | <p>By read units.</p>  |
| <code>REQUESTS</code> | <code>&quot;requests&quot;</code> | <p>By requests of any outcome: the sum of the six request counts.</p>  |
| <code>FAILURES</code> | <code>&quot;failures&quot;</code> | <p>By failed requests: client errors, server errors, throttled requests and billing refusals together.</p>  |
