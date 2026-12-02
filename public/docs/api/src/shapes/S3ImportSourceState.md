# S3ImportSourceState

<p>The state of an S3 import's source.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>roleArn</code> | <code>roleArn</code> | [IamRoleArn](../shapes/IamRoleArn.md) | Yes | — | length: <code>{&quot;max&quot;:606,&quot;min&quot;:32}</code>; pattern: <code>&quot;^arn:aws:iam::[0-9]{12}:role/([!-~]{1,510}/)?[A-Za-z0-9+=,.@_-]{1,64}$&quot;</code> | <p>The role Leyline assumes to read your bucket.</p>  |
| <code>bucket</code> | <code>bucket</code> | [S3BucketName](../shapes/S3BucketName.md) | Yes | — | length: <code>{&quot;max&quot;:63,&quot;min&quot;:3}</code>; pattern: <code>&quot;^[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$&quot;</code> | <p>The bucket the files are in.</p>  |
| <code>prefix</code> | <code>prefix</code> | [S3KeyPrefix](../shapes/S3KeyPrefix.md) | No | — | length: <code>{&quot;max&quot;:900,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\x00-\\x1F\\x7F]+$&quot;</code> | <p>The key prefix the files are under. Absent when the whole bucket is read.</p>  |
| <code>region</code> | <code>region</code> | [AwsRegion](../shapes/AwsRegion.md) | No | — | length: <code>{&quot;max&quot;:14,&quot;min&quot;:9}</code>; pattern: <code>&quot;^[a-z]{2}-[a-z]{4,9}-[0-9]$&quot;</code> | <p>The bucket's region. Absent when it is the region the import runs in.</p>  |
| <code>discovered</code> | <code>discovered</code> | [ImportDiscovery](../shapes/ImportDiscovery.md) | No | — | — | <p>What was found under the prefix when the import started. Absent until then.</p>  |
