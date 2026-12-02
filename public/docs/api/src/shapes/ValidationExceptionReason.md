# ValidationExceptionReason

<p>Why a request failed validation.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>CANNOT_PARSE</code> | <code>&quot;cannotParse&quot;</code> | <p>The request could not be understood — malformed body, wrong content type, or a value of the wrong type.</p>  |
| <code>FIELD_VALIDATION_FAILED</code> | <code>&quot;fieldValidationFailed&quot;</code> | <p>One or more input fields were individually invalid. See <code>fieldList</code>.</p>  |
| <code>INVALID_TOKEN</code> | <code>&quot;invalidToken&quot;</code> | <p>A pagination token was malformed, expired, or does not belong to this request or caller. Start again from the first page.</p>  |
| <code>QUERY_TIMEOUT</code> | <code>&quot;queryTimeout&quot;</code> | <p>The interactive query exceeded its execution time limit and was stopped. Any proposed write was not applied.</p> <p>Narrow the query, add an index, or run a read through a query job. <code>fieldList</code> names <code>query</code>. Do not automatically repeat the same query.</p>  |
| <code>RESPONSE_TOO_LARGE</code> | <code>&quot;responseTooLarge&quot;</code> | <p>A query ran, and its serialized result is larger than a synchronous response may carry (5 MiB). <code>fieldList</code> names <code>query</code>, because the remedy is a different statement: add or lower <code>LIMIT</code>, or page a compatible ordered read with <code>keyset</code> pagination. Repeating it unchanged fails the same way, so clients should not retry it.</p>  |
| <code>SYNC_WRITE_TOO_LARGE</code> | <code>&quot;syncWriteTooLarge&quot;</code> | <p>The request body exceeds 1 MiB, or the synchronous change exceeds 8 MiB of encoded data or 1,000 touched nodes or relationships. Nothing was committed. Use an import for bulk data or reduce the change before submitting a new request.</p>  |
| <code>ROW_LIMIT_EXCEEDED</code> | <code>&quot;rowLimitExceeded&quot;</code> | <p>A statement would build more rows at once than one statement may: a pipeline whose <code>UNWIND</code> lists multiply (<code>UNWIND $a AS x UNWIND $b AS y</code> makes every pair), or a read whose expansion passes the row limit. It was refused before the rows were built, or as they passed the limit, so nothing partial comes back and a write it would have made was not applied. <code>fieldList</code> names <code>query</code>, because the remedy is a different statement: unwind shorter lists, filter or <code>LIMIT</code> the rows before an <code>UNWIND</code>, or aggregate. Repeating it unchanged fails the same way, so clients should not retry it.</p>  |
| <code>UNKNOWN_OPERATION</code> | <code>&quot;unknownOperation&quot;</code> | <p>The request names no operation: no method and path the API serves.</p>  |
| <code>CLIENT_TOKEN_REQUIRED</code> | <code>&quot;clientTokenRequired&quot;</code> | <p>The operation takes a <code>clientToken</code> and the request carried none. Generated clients fill one; a hand-written call must send its own, so a retry after a lost response cannot apply the change twice.</p>  |
| <code>CLIENT_TOKEN_MISMATCH</code> | <code>&quot;clientTokenMismatch&quot;</code> | <p>The <code>clientToken</code> was already used, within its retry window, for a request with different inputs. Send a new token for a new request.</p>  |
| <code>UPLOAD_SIZE_MISMATCH</code> | <code>&quot;uploadSizeMismatch&quot;</code> | <p>An uploaded import file does not match what the import declared: a part, the parts together, or the assembled object differs in size from <code>sizeBytes</code>. Nothing was assembled or started. Upload each part at exactly the size the upload slot gave, or declare the true size in a new import.</p>  |
| <code>TOO_MANY_GRAPH_GRANTS</code> | <code>&quot;tooManyGraphGrants&quot;</code> | <p>The caller holds more individual graph grants than one request may be scoped by. The request cannot be changed to fit; hold a role that covers all graphs (<code>allGraphs</code>) instead of individual grants.</p>  |
| <code>DESTINATION_OUTSIDE_HOME_REGION</code> | <code>&quot;destinationOutsideHomeRegion&quot;</code> | <p>An export's destination is in a different region than the graph's home. Exports are written from the graph's home region to a bucket in that same region; a bucket in another region is not supported, so no cross-region transfer is ever charged. <code>fieldList</code> names <code>destination.s3.region</code>. Name a bucket in the graph's home region, or omit <code>region</code>.</p>  |
| <code>OTHER</code> | <code>&quot;other&quot;</code> | <p>The request failed validation for a reason not covered above.</p>  |
