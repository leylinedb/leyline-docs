# UploadImportSource

<p>The files to upload for an import.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>files</code> | <code>files</code> | [ImportFileList](../shapes/ImportFileList.md) | Yes | — | length: <code>{&quot;max&quot;:500,&quot;min&quot;:1}</code> | <p>The files to upload, with each file's name and size. At most 500 files; use an S3 source for larger imports. Files under 64 MiB take one upload URL each and larger files one per 64 MiB part; an import may need at most 1,000 URLs in total, and declaring files that need more is refused as invalid input naming <code>source/upload/files</code>.</p>  |
