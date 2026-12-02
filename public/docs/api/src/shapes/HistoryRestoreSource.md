# HistoryRestoreSource

<p>A retained history and the committed state to restore from it.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>historyId</code> | <code>historyId</code> | [GraphHistoryId](../shapes/GraphHistoryId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^h_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The retained history containing the source state.</p>  |
| <code>readView</code> | <code>readView</code> | [HistoricalReadView](../shapes/HistoricalReadView.md) | Yes | — | — | <p>The retained generation or timestamp to restore.</p>  |
