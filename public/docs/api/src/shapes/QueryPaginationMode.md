# QueryPaginationMode

<p>How an ordered read is divided into result pages.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>KEYSET</code> | <code>&quot;keyset&quot;</code> | <p>Continue an indexed ordered read from the preceding page. Rows with equal ordered values use a stable tie-breaker to avoid skipping or repeating rows.</p>  |
