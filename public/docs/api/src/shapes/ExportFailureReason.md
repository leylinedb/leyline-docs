# ExportFailureReason

<p>Why an export failed.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>DESTINATION_ACCESS_DENIED</code> | <code>&quot;destinationAccessDenied&quot;</code> | <p>The role could not be assumed, or it may not write to the bucket prefix. Fix the role's trust or permissions, then start a new export.</p>  |
| <code>KMS_ACCESS_DENIED</code> | <code>&quot;kmsAccessDenied&quot;</code> | <p>The bucket's encryption key refused the role. Allow the role to use the key, then start a new export.</p>  |
| <code>DESTINATION_BUCKET_NOT_FOUND</code> | <code>&quot;destinationBucketNotFound&quot;</code> | <p>The bucket does not exist. Check its name, then start a new export.</p>  |
| <code>DESTINATION_REGION_MISMATCH</code> | <code>&quot;destinationRegionMismatch&quot;</code> | <p>The bucket is in a different region than the destination names. Correct <code>region</code>, then start a new export.</p>  |
| <code>SNAPSHOT_EXPIRED</code> | <code>&quot;snapshotExpired&quot;</code> | <p>The generation being exported was no longer available before the export finished. Nothing mixed from several generations is ever written; start a new export to read the current one.</p>  |
| <code>UNSUPPORTED_VALUE</code> | <code>&quot;unsupportedValue&quot;</code> | <p>The graph holds a value the export format cannot carry. It is never coerced into another type, so no export of this graph in this format can succeed until the value is changed.</p>  |
| <code>INTERNAL_ERROR</code> | <code>&quot;internalError&quot;</code> | <p>Something on the platform's side. Start a new export; if it repeats, contact support with the export id.</p>  |
