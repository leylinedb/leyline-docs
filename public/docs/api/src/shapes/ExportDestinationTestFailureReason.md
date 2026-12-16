# ExportDestinationTestFailureReason

<p>Why the export destination test did not pass.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>CONNECTOR_UNAVAILABLE</code> | <code>&quot;connectorUnavailable&quot;</code> | <p>Leyline could not use its export connector. Retry later.</p>  |
| <code>ROLE_NOT_ASSUMABLE</code> | <code>&quot;roleNotAssumable&quot;</code> | <p>The customer role refused the connector.</p>  |
| <code>EXTERNAL_ID_NOT_REQUIRED</code> | <code>&quot;externalIdNotRequired&quot;</code> | <p>The customer role must require the organization's external id.</p>  |
| <code>DESTINATION_ACCESS_DENIED</code> | <code>&quot;destinationAccessDenied&quot;</code> | <p>The role is missing permission on the export folder.</p>  |
| <code>KMS_ACCESS_DENIED</code> | <code>&quot;kmsAccessDenied&quot;</code> | <p>The role could not use the bucket's encryption key.</p>  |
| <code>DESTINATION_BUCKET_NOT_FOUND</code> | <code>&quot;destinationBucketNotFound&quot;</code> | <p>The S3 bucket does not exist.</p>  |
| <code>DESTINATION_REGION_MISMATCH</code> | <code>&quot;destinationRegionMismatch&quot;</code> | <p>The bucket is outside the graph's home region.</p>  |
| <code>FOLDER_IN_USE</code> | <code>&quot;folderInUse&quot;</code> | <p>The temporary export folder already contains a start marker. Retry to use a new folder.</p>  |
| <code>TIMED_OUT</code> | <code>&quot;timedOut&quot;</code> | <p>The check ran out of time. Retry it.</p>  |
| <code>INTERNAL_ERROR</code> | <code>&quot;internalError&quot;</code> | <p>The check could not complete. Retry it.</p>  |
