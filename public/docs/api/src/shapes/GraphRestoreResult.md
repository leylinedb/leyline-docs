# GraphRestoreResult

<p>The new graph created by a successful restore and the configuration
copied from its source.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>graphId</code> | <code>graphId</code> | [GraphId](../shapes/GraphId.md) | Yes | — | length: <code>{&quot;max&quot;:36,&quot;min&quot;:28}</code>; pattern: <code>&quot;^g_[0-9a-hjkmnp-tv-z]{26}(_([a-z]{3}-)?[a-z]{3})?$&quot;</code> | <p>The new graph's identifier.</p>  |
| <code>graphCreatedAt</code> | <code>graphCreatedAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When the restored graph was created.</p>  |
| <code>historyPolicy</code> | <code>historyPolicy</code> | [HistoryPolicy](../shapes/HistoryPolicy.md) | No | — | — | <p>The retention policy the new graph was created with, when the restore carried one; absent when it starts with retention disabled.</p>  |
| <code>carried</code> | <code>carried</code> | [RestoreCarried](../shapes/RestoreCarried.md) | Yes | — | — | <p>Configuration copied from the source.</p>  |
| <code>generation</code> | <code>generation</code> | [GraphGeneration](../shapes/GraphGeneration.md) | No | — | range: <code>{&quot;max&quot;:9007199254740991,&quot;min&quot;:0}</code> | <p>The target graph's generation when the restore completed, not the backup source's generation. Pass it as <code>readView.atLeastGeneration</code> to read the restored data. Older completed restores may omit it.</p>  |
