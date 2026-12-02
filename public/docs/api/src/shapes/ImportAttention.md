# ImportAttention

<p>Whether an import needs attention. <code>awaitingStart</code> means the import is
waiting for <a href="../operations/API_StartImport.md">StartImport</a>; it does not describe a client's local transfer
progress.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>NONE</code> | <code>&quot;none&quot;</code> | <p>No action is currently indicated.</p>  |
| <code>AWAITING_START</code> | <code>&quot;awaitingStart&quot;</code> | <p>The import has not been started: for an upload source, upload the files and call <a href="../operations/API_StartImport.md">StartImport</a>; for an S3 source, call <a href="../operations/API_StartImport.md">StartImport</a>.</p>  |
| <code>FAILED</code> | <code>&quot;failed&quot;</code> | <p>The import failed and needs review.</p>  |
