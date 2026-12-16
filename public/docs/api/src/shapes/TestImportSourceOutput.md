# TestImportSourceOutput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>accessible</code> | <code>accessible</code> | [SourceAccessible](../shapes/SourceAccessible.md) | Yes | — | — | <p>Whether the listing succeeded and, if requested, the object probe returned <code>sampleReadable</code>. An empty listing has no object to probe.</p>  |
| <code>discovered</code> | <code>discovered</code> | [ImportDiscovery](../shapes/ImportDiscovery.md) | No | — | — | <p>What is under the prefix, when listing succeeds.</p>  |
| <code>sampleKeys</code> | <code>sampleKeys</code> | [ImportSampleKeys](../shapes/ImportSampleKeys.md) | No | — | length: <code>{&quot;max&quot;:10,&quot;min&quot;:null}</code> | <p>The first few object keys under the prefix, relative to it.</p>  |
| <code>failureReason</code> | <code>failureReason</code> | [ImportSourceFailureReason](../shapes/ImportSourceFailureReason.md) | No | — | — | <p>Why the role assumption or listing failed.</p>  |
| <code>awsErrorCode</code> | <code>awsErrorCode</code> | [AwsErrorCode](../shapes/AwsErrorCode.md) | No | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9.]{1,64}$&quot;</code> | <p>The error code AWS answered the failed step with, such as <code>AccessDenied</code> or <code>NoSuchBucket</code>, when it gave one. Only ever the code: AWS's message can name accounts other than yours.</p>  |
| <code>objectProbeStatus</code> | <code>objectProbeStatus</code> | [ImportSourceObjectProbeStatus](../shapes/ImportSourceObjectProbeStatus.md) | No | — | — | <p>The outcome of the requested object probe after a successful listing.</p>  |
