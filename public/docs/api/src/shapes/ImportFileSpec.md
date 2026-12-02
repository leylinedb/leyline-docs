# ImportFileSpec

<p>One file you intend to upload.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>name</code> | <code>name</code> | [ImportFileName](../shapes/ImportFileName.md) | Yes | — | length: <code>{&quot;max&quot;:200,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9][A-Za-z0-9._-]{0,199}$&quot;</code> | <p>What to call it.</p>  |
| <code>sizeBytes</code> | <code>sizeBytes</code> | [ImportFileSize](../shapes/ImportFileSize.md) | Yes | — | range: <code>{&quot;max&quot;:4294967296,&quot;min&quot;:1}</code> | <p>The file's size in bytes. Each uploaded file is limited to 4 GiB; split larger inputs into multiple files or use an S3 source.</p>  |
