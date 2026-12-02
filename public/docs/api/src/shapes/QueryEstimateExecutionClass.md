# QueryEstimateExecutionClass

<p>The execution API that accepts the estimated statement.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>SYNCHRONOUS</code> | <code>&quot;synchronous&quot;</code> | <p>Submit the statement to <a href="../operations/API_ExecuteQuery.md">ExecuteQuery</a>.</p>  |
| <code>QUERY_JOB</code> | <code>&quot;queryJob&quot;</code> | <p>Submit the statement to <a href="../operations/API_CreateQueryJob.md">CreateQueryJob</a>.</p>  |
