# ImportSource

<p>Where an import reads its files from. Declare exactly one variant.</p>

Type: <code>union</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>upload</code> | <code>upload</code> | [UploadImportSource](../shapes/UploadImportSource.md) | No | — | — | <p>Files you upload yourself.</p>  |
| <code>s3</code> | <code>s3</code> | [S3ImportSource](../shapes/S3ImportSource.md) | No | — | — | <p>A prefix in your own S3 bucket, read when the import starts.</p>  |

A union carries exactly one member.
