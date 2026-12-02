# HistoryRetention

<p>How long to retain superseded graph states.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>retentionSeconds</code> | <code>retentionSeconds</code> | [HistoryRetentionSeconds](../shapes/HistoryRetentionSeconds.md) | Yes | — | range: <code>{&quot;max&quot;:3024000,&quot;min&quot;:3600}</code> | <p>One hour through 35 days.</p>  |
