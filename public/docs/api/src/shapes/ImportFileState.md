# ImportFileState

<p>A declared file's upload state. Use it to determine which files still
need to be uploaded. For multipart progress, call <a href="../operations/API_StartImportFileUpload.md">StartImportFileUpload</a>.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>name</code> | <code>name</code> | [ImportFileName](../shapes/ImportFileName.md) | Yes | — | length: <code>{&quot;max&quot;:200,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9][A-Za-z0-9._-]{0,199}$&quot;</code> | <p>The declared file name.</p>  |
| <code>sizeBytes</code> | <code>sizeBytes</code> | [ByteCount](../shapes/ByteCount.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>The size that was declared for this file, in bytes.</p>  |
| <code>status</code> | <code>status</code> | [ImportFileStatus](../shapes/ImportFileStatus.md) | Yes | — | — | <p>Whether the file has fully arrived.</p>  |
