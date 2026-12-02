# ImportStatus

<p>Where an import has got to.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>PENDING_START</code> | <code>&quot;pendingStart&quot;</code> | <p>Reserved; nothing has been read yet. For an upload source, upload each file, then call <a href="../operations/API_StartImport.md">StartImport</a>; for an S3 source, call <a href="../operations/API_StartImport.md">StartImport</a> when the role and prefix are ready. <a href="../operations/API_CancelImport.md">CancelImport</a> ends it instead.</p>  |
| <code>RUNNING</code> | <code>&quot;running&quot;</code> | <p>The build is running. <code>phase</code> says which stage it has reached. An import that cannot finish ends <code>failed</code> with a reason; it does not stay <code>running</code>.</p>  |
| <code>DONE</code> | <code>&quot;done&quot;</code> | <p>Finished. The graph is live and can be queried.</p>  |
| <code>FAILED</code> | <code>&quot;failed&quot;</code> | <p>The build stopped and will not resume. <code>failureReason</code> says why, and the counts record how many lines were read and refused.</p>  |
| <code>CANCELLED</code> | <code>&quot;cancelled&quot;</code> | <p>Permanently cancelled before graph publication. The job is retained.</p>  |
