# JobUsageOutcome

<p>How a job's metered work ended.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>SUCCEEDED</code> | <code>&quot;succeeded&quot;</code> | <p>The work completed.</p>  |
| <code>FAILED</code> | <code>&quot;failed&quot;</code> | <p>The work stopped because its own content was refused after it began, such as a value of the wrong type.</p>  |
| <code>TIMED_OUT</code> | <code>&quot;timedOut&quot;</code> | <p>The work stopped at its time budget.</p>  |
| <code>EXCEEDED</code> | <code>&quot;exceeded&quot;</code> | <p>The work stopped at a bound it crossed: a cost ceiling, a hop limit, or more rows than a result may hold.</p>  |
| <code>CANCELLED</code> | <code>&quot;cancelled&quot;</code> | <p>The caller cancelled the work.</p>  |
