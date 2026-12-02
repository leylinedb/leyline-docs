# HistoryPolicy

<p>Whether, and for how long, a graph's commits are retained. Disabled by
default; enabling requires a retention, so the two cannot disagree.</p>

Type: <code>union</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>disabled</code> | <code>disabled</code> | <code>unit</code> | No | — | — | <p>Retain nothing beyond the current state.</p>  |
| <code>enabled</code> | <code>enabled</code> | [HistoryRetention](../shapes/HistoryRetention.md) | No | — | — | <p>Retain every commit for <code>retentionSeconds</code> after it is superseded.</p>  |

A union carries exactly one member.
