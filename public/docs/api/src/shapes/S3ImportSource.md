# S3ImportSource

<p>Read the import straight from a prefix in your own S3 bucket.</p>
<p>You create a role in your account that trusts Leyline's connector
principal — <a href="../operations/API_GetImportConnector.md">GetImportConnector</a> tells you which, and the external id to
require — and can list and read the prefix. Every nonempty object under the
prefix is a file of the import, except that when <code>prefix</code> names a completed
Leyline export folder (<code>{prefix}/leyline-export/{exportId}</code> holding both
<code>_started</code> and <code>manifest.json</code> at its root), those two metadata files are
skipped so an export can be re-imported unchanged; mappings match on the key
relative to <code>prefix</code>. The listing happens at <a href="../operations/API_StartImport.md">StartImport</a>, so what is under
the prefix then is what is imported. <a href="../operations/API_TestImportSource.md">TestImportSource</a> checks the access
before you commit.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>roleArn</code> | <code>roleArn</code> | [IamRoleArn](../shapes/IamRoleArn.md) | Yes | — | length: <code>{&quot;max&quot;:606,&quot;min&quot;:32}</code>; pattern: <code>&quot;^arn:aws:iam::[0-9]{12}:role/([!-~]{1,510}/)?[A-Za-z0-9+=,.@_-]{1,64}$&quot;</code> | <p>The role Leyline assumes to read your bucket, in your account.</p>  |
| <code>bucket</code> | <code>bucket</code> | [S3BucketName](../shapes/S3BucketName.md) | Yes | — | length: <code>{&quot;max&quot;:63,&quot;min&quot;:3}</code>; pattern: <code>&quot;^[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$&quot;</code> | <p>The bucket the files are in.</p>  |
| <code>prefix</code> | <code>prefix</code> | [S3KeyPrefix](../shapes/S3KeyPrefix.md) | No | — | length: <code>{&quot;max&quot;:900,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\x00-\\x1F\\x7F]+$&quot;</code> | <p>The key prefix the files are under. Everything beneath it is read. Omit for the whole bucket.</p>  |
| <code>region</code> | <code>region</code> | [AwsRegion](../shapes/AwsRegion.md) | No | — | length: <code>{&quot;max&quot;:14,&quot;min&quot;:9}</code>; pattern: <code>&quot;^[a-z]{2}-[a-z]{4,9}-[0-9]$&quot;</code> | <p>The bucket's region. Omit when it is the region the import runs in.</p>  |
