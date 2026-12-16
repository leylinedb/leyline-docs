# ActiveExportSlot

<p>A running export holding an active export slot.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>graphId</code> | <code>graphId</code> | [GraphId](../shapes/GraphId.md) | Yes | — | length: <code>{&quot;max&quot;:36,&quot;min&quot;:28}</code>; pattern: <code>&quot;^g_[0-9a-hjkmnp-tv-z]{26}(_([a-z]{3}-)?[a-z]{3})?$&quot;</code> | <p>The graph the export reads.</p>  |
| <code>exportId</code> | <code>exportId</code> | [ExportId](../shapes/ExportId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^x_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The export occupying the slot. Pass this and the graph id to <a href="../operations/API_GetExport.md">GetExport</a>.</p>  |
