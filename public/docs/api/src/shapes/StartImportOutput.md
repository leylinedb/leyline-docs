# StartImportOutput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>import</code> | <code>import</code> | [ImportJobData](../shapes/ImportJobData.md) | Yes | — | — | <p>The import's current state and progress.</p>  |
| <code>location</code> | <code>location</code> | [ResourceLocation](../shapes/ResourceLocation.md) | Yes | — | length: <code>{&quot;max&quot;:512,&quot;min&quot;:1}</code> | <p>The resource to poll, also returned in the Location header.</p>  |
| <code>retryAfterSeconds</code> | <code>retryAfterSeconds</code> | [RetryAfterSeconds](../shapes/RetryAfterSeconds.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:1}</code> | <p>Suggested polling delay, in whole seconds. Absent once the work is terminal.</p>  |
