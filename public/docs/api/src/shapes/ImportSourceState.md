# ImportSourceState

<p>An import's source as it stands now. Same variants as <a href="../shapes/ImportSource.md">ImportSource</a>.</p>

Type: <code>union</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>upload</code> | <code>upload</code> | [UploadImportSourceState](../shapes/UploadImportSourceState.md) | No | — | — | <p>The files declared for upload, and which have arrived.</p>  |
| <code>s3</code> | <code>s3</code> | [S3ImportSourceState](../shapes/S3ImportSourceState.md) | No | — | — | <p>The S3 prefix the files are read from, and what was found there.</p>  |

A union carries exactly one member.
