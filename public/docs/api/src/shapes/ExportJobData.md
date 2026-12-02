# ExportJobData

<p>One export job.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>id</code> | <code>id</code> | [ExportId](../shapes/ExportId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^x_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The service-assigned export identifier.</p>  |
| <code>status</code> | <code>status</code> | [ExportStatus](../shapes/ExportStatus.md) | Yes | — | — | <p>The export's current state.</p>  |
| <code>format</code> | <code>format</code> | [ExportFormat](../shapes/ExportFormat.md) | Yes | — | — | <p>The format of the files written.</p>  |
| <code>destination</code> | <code>destination</code> | [ExportDestination](../shapes/ExportDestination.md) | Yes | — | — | <p>Where the files are written.</p>  |
| <code>progress</code> | <code>progress</code> | [ExportCounts](../shapes/ExportCounts.md) | No | — | — | <p>What has been written so far.</p>  |
| <code>failureReason</code> | <code>failureReason</code> | [ExportFailureReason](../shapes/ExportFailureReason.md) | No | — | — | <p>Why the export failed. Present only with <code>failed</code>.</p>  |
| <code>result</code> | <code>result</code> | [ExportResult](../shapes/ExportResult.md) | No | — | — | <p>What was written. Present only with <code>done</code>.</p>  |
| <code>createdAt</code> | <code>createdAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When the export was created.</p>  |
| <code>updatedAt</code> | <code>updatedAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When the job last changed state.</p>  |
