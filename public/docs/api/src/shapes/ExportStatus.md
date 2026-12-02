# ExportStatus

<p>Where an export has got to.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>PENDING_START</code> | <code>&quot;pendingStart&quot;</code> | <p>Created. Nothing has been read or written yet. Call <a href="../operations/API_StartExport.md">StartExport</a> to begin.</p>  |
| <code>RUNNING</code> | <code>&quot;running&quot;</code> | <p>The export is reading the graph and writing files. <code>progress</code> says how far it has got.</p>  |
| <code>DONE</code> | <code>&quot;done&quot;</code> | <p>Finished. Every file and the manifest are in the destination, and <code>result</code> describes them.</p>  |
| <code>FAILED</code> | <code>&quot;failed&quot;</code> | <p>The export stopped and will not resume. <code>failureReason</code> says why. Files already written may remain in the destination, but without a manifest they are not a complete export.</p>  |
| <code>CANCELLED</code> | <code>&quot;cancelled&quot;</code> | <p>Permanently cancelled. The job is retained. Files already written may remain in the destination, but without a manifest they are not a complete export.</p>  |
