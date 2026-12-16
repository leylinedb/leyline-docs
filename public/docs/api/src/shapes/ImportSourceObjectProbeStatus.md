# ImportSourceObjectProbeStatus

<p>The outcome of sampling the first nonempty object under an import prefix.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>SAMPLE_READABLE</code> | <code>&quot;sampleReadable&quot;</code> | <p>The object could be read and its first text line decoded as UTF-8, after gzip decompression for a <code>.gz</code> key. This result applies only to the opening sample of this one object.</p>  |
| <code>EMPTY</code> | <code>&quot;empty&quot;</code> | <p>Add a nonempty object under the prefix and test again.</p>  |
| <code>READ_DENIED</code> | <code>&quot;readDenied&quot;</code> | <p>Check <code>s3:GetObject</code> access. For SSE-KMS, check the role's permissions and the key policy. A shorter prefix leaves more room for the KMS permissions in the session policy. S3 can also deny a read if the object disappeared. List the prefix again before changing permissions.</p>  |
| <code>OBJECT_CHANGED</code> | <code>&quot;objectChanged&quot;</code> | <p>The listed object disappeared or changed before it could be sampled. List it again and retry.</p>  |
| <code>READ_FAILED</code> | <code>&quot;readFailed&quot;</code> | <p>The sample could not be fetched. Check the AWS error code if present.</p>  |
| <code>TIMED_OUT</code> | <code>&quot;timedOut&quot;</code> | <p>The read did not finish in the probe's time budget. Retry the test.</p>  |
| <code>INVALID_FORMAT</code> | <code>&quot;invalidFormat&quot;</code> | <p>The sampled gzip stream is damaged, or the sample has no readable first text line. Check the file and its compression.</p>  |
| <code>SAMPLE_LIMIT_REACHED</code> | <code>&quot;sampleLimitReached&quot;</code> | <p>The probe reached its byte limit before it could check the first line.</p>  |
