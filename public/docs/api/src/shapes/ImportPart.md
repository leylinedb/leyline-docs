# ImportPart

<p>Where to upload one part of a file.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>partNumber</code> | <code>partNumber</code> | [UploadPartNumber](../shapes/UploadPartNumber.md) | Yes | — | range: <code>{&quot;max&quot;:1000,&quot;min&quot;:1}</code> | <p>Which part this is. Part numbers start at 1 and ascend.</p>  |
| <code>url</code> | <code>url</code> | [UploadUrl](../shapes/UploadUrl.md) | Yes | — | length: <code>{&quot;max&quot;:8192,&quot;min&quot;:1}</code> | <p>Upload this part with HTTP PUT before the URL expires.</p>  |
