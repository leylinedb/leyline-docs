# CustomerS3ExportDestination

<p>An S3 prefix in your own bucket that an export writes to.</p>
<p>You create a role in your account that trusts Leyline's connector
principal — <a href="../operations/API_GetExportConnector.md">GetExportConnector</a> tells you which, and the <code>sts:ExternalId</code>
value your trust policy must require to prevent cross-organization
confused-deputy assumption — and can write under the prefix. The role is
assumed when the export starts, so <a href="../operations/API_StartExport.md">StartExport</a> reports an inaccessible
destination as a failed export with a <code>failureReason</code>. Use
<a href="../operations/API_TestExportDestination.md">TestExportDestination</a> to check the role, external id trust requirement,
and write permissions before starting an export.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>roleArn</code> | <code>roleArn</code> | [IamRoleArn](../shapes/IamRoleArn.md) | Yes | — | length: <code>{&quot;max&quot;:606,&quot;min&quot;:32}</code>; pattern: <code>&quot;^arn:aws:iam::[0-9]{12}:role/([!-~]{1,510}/)?[A-Za-z0-9+=,.@_-]{1,64}$&quot;</code> | <p>The role Leyline assumes to write to your bucket, in your account.</p>  |
| <code>bucket</code> | <code>bucket</code> | [S3BucketName](../shapes/S3BucketName.md) | Yes | — | length: <code>{&quot;max&quot;:63,&quot;min&quot;:3}</code>; pattern: <code>&quot;^[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$&quot;</code> | <p>The bucket to write to.</p>  |
| <code>prefix</code> | <code>prefix</code> | [S3KeyPrefix](../shapes/S3KeyPrefix.md) | No | — | length: <code>{&quot;max&quot;:900,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\x00-\\x1F\\x7F]+$&quot;</code> | <p>The key prefix the files are written under. Omit for the root of the bucket.</p>  |
| <code>region</code> | <code>region</code> | [AwsRegion](../shapes/AwsRegion.md) | No | — | length: <code>{&quot;max&quot;:14,&quot;min&quot;:9}</code>; pattern: <code>&quot;^[a-z]{2}-[a-z]{4,9}-[0-9]$&quot;</code> | <p>The bucket's region. Omit when it is the region the export runs in.</p>  |
