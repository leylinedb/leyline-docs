# QueryExecutionMode

<p>Whether to wait for a statement to be applied.</p>
<p>This enum is open: new values can be added, so keep a value you do not know.
Treat a mode you do not know as one you do not handle.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>SYNCHRONOUS</code> | <code>&quot;synchronous&quot;</code> | <p>Run a read immediately, or wait briefly for a write. A write that has not completed within the wait can return <code>queued</code>; poll <a href="../operations/API_GetWrite.md">GetWrite</a>.</p>  |
| <code>QUEUED</code> | <code>&quot;queued&quot;</code> | <p>Accept a write for asynchronous execution. Returns no rows and omits <code>generation</code> and <code>stats</code>. Poll <a href="../operations/API_GetWrite.md">GetWrite</a> with the returned <code>writeId</code> for its outcome and billed units.</p> <p>Writes commit atomically, but concurrent requests can commit in either order. Wait for an earlier write to succeed before submitting a dependent write. Reads cannot use this mode.</p>  |
