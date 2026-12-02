# CreateGraphBackupOutput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>backup</code> | <code>backup</code> | [GraphBackupData](../shapes/GraphBackupData.md) | Yes | — | — | <p>The backup's current metadata and state.</p>  |
| <code>location</code> | <code>location</code> | [ResourceLocation](../shapes/ResourceLocation.md) | Yes | — | length: <code>{&quot;max&quot;:512,&quot;min&quot;:1}</code> | <p>The created resource's URL path, also returned in the Location header.</p>  |
| <code>retryAfterSeconds</code> | <code>retryAfterSeconds</code> | [RetryAfterSeconds](../shapes/RetryAfterSeconds.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:1}</code> | <p>Suggested polling delay, in whole seconds. The Retry-After header carries this value only while the backup is being created.</p>  |
