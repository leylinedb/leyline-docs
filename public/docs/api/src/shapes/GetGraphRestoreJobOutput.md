# GetGraphRestoreJobOutput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>job</code> | <code>job</code> | [GraphRestoreJobData](../shapes/GraphRestoreJobData.md) | Yes | — | — | <p>The job's current status and result metadata.</p>  |
| <code>retryAfterSeconds</code> | <code>retryAfterSeconds</code> | [RetryAfterSeconds](../shapes/RetryAfterSeconds.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:1}</code> | <p>Suggested polling delay, in whole seconds. The Retry-After header carries this value only while the restore job is in progress.</p>  |
