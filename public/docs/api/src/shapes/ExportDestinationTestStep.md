# ExportDestinationTestStep

<p>Where the export destination test stopped.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>ASSUME_ROLE</code> | <code>&quot;assumeRole&quot;</code> | <p>Assume the customer role with the organization's external id.</p>  |
| <code>LIST_FOLDER</code> | <code>&quot;listFolder&quot;</code> | <p>List the temporary export folder.</p>  |
| <code>BEGIN_UPLOAD</code> | <code>&quot;beginUpload&quot;</code> | <p>Start a multipart upload.</p>  |
| <code>UPLOAD_PART</code> | <code>&quot;uploadPart&quot;</code> | <p>Upload the probe part.</p>  |
| <code>ABORT_UPLOAD</code> | <code>&quot;abortUpload&quot;</code> | <p>Abort the temporary upload.</p>  |
