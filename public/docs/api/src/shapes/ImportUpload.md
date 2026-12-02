# ImportUpload

<p>Upload instructions for one file.</p>
<p>If <code>url</code> is present, send the complete file with HTTP <code>PUT</code>. For a
multipart upload, split the file using <code>partSizeBytes</code> and <code>PUT</code> each
part to its corresponding URL in <code>parts</code>, which lists only the parts that
have not arrived yet. When every part has arrived, call
<a href="../operations/API_CompleteImportFileUpload.md">CompleteImportFileUpload</a>; a file sent in one request may call it too,
to confirm the file arrived.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>name</code> | <code>name</code> | [ImportFileName](../shapes/ImportFileName.md) | Yes | — | length: <code>{&quot;max&quot;:200,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9][A-Za-z0-9._-]{0,199}$&quot;</code> | <p>Which declared file this is for.</p>  |
| <code>url</code> | <code>url</code> | [UploadUrl](../shapes/UploadUrl.md) | No | — | length: <code>{&quot;max&quot;:8192,&quot;min&quot;:1}</code> | <p><code>PUT</code> the whole file here. Absent when the file is to be sent in parts.</p>  |
| <code>parts</code> | <code>parts</code> | [ImportPartList](../shapes/ImportPartList.md) | No | — | length: <code>{&quot;max&quot;:1000,&quot;min&quot;:null}</code> | <p>A URL for each part that has not arrived yet, in order. Empty once every part has arrived. Absent for a single-request upload.</p>  |
| <code>partSizeBytes</code> | <code>partSizeBytes</code> | [ByteCount](../shapes/ByteCount.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>How large each part must be, in bytes. Every part except the last must be exactly this size. Absent for a single-request upload.</p>  |
| <code>expiresAt</code> | <code>expiresAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When these upload URLs expire. Call <a href="../operations/API_StartImportFileUpload.md">StartImportFileUpload</a> again for fresh URLs without discarding parts already received.</p>  |
| <code>uploadedPartNumbers</code> | <code>uploadedPartNumbers</code> | [UploadedPartNumberList](../shapes/UploadedPartNumberList.md) | No | — | length: <code>{&quot;max&quot;:1000,&quot;min&quot;:null}</code> | <p>The numbers of the parts that have already arrived, in ascending order. Absent for a single-request upload.</p>  |
