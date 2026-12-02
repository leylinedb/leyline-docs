# ExportSummary

<p>An export's status and timestamps, without its destination. Use
<a href="../operations/API_GetExport.md">GetExport</a> for the full job.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>id</code> | <code>id</code> | [ExportId](../shapes/ExportId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^x_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The service-assigned export identifier.</p>  |
| <code>status</code> | <code>status</code> | [ExportStatus](../shapes/ExportStatus.md) | Yes | — | — | <p>The export's current state.</p>  |
| <code>failureReason</code> | <code>failureReason</code> | [ExportFailureReason](../shapes/ExportFailureReason.md) | No | — | — | <p>Why the export failed, if applicable.</p>  |
| <code>createdAt</code> | <code>createdAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When the export was created.</p>  |
| <code>updatedAt</code> | <code>updatedAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When the export state last changed.</p>  |
