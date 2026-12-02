# QuotaUnit

<p>How a quota's values are measured.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>REQUESTS_PER_SECOND</code> | <code>&quot;requestsPerSecond&quot;</code> | <p>A request rate: requests per second, with a burst of requests that can be spent at once.</p>  |
| <code>CONCURRENT</code> | <code>&quot;concurrent&quot;</code> | <p>How many may run at once.</p>  |
| <code>COUNT</code> | <code>&quot;count&quot;</code> | <p>How many may exist, or be created in the period the quota names.</p>  |
| <code>BYTES</code> | <code>&quot;bytes&quot;</code> | <p>How many bytes may be held.</p>  |
