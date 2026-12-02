# HistoryIntervalData

<p>A continuous period of history capture and the part still readable.
Times between separate intervals are not guaranteed to be recoverable.</p>
<p>A commit with a generation below the <code>baselineGeneration</code> of the earliest
retained interval can disappear at any time. A commit made in a gap between
intervals is retained only if it is a later interval's baseline.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>id</code> | <code>id</code> | [HistoryIntervalId](../shapes/HistoryIntervalId.md) | Yes | — | length: <code>{&quot;max&quot;:20,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[0-9]+$&quot;</code> | <p>The identifier of this capture interval.</p>  |
| <code>startsAt</code> | <code>startsAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When continuous capture began, inclusive.</p>  |
| <code>baselineGeneration</code> | <code>baselineGeneration</code> | [GraphGeneration](../shapes/GraphGeneration.md) | Yes | — | range: <code>{&quot;max&quot;:9007199254740991,&quot;min&quot;:0}</code> | <p>The generation of this interval's baseline: the graph's newest generation when capture began, which can have been made before <code>startsAt</code>. It can be one that changed neither data nor storage, which is not listed as a commit. The interval's retention covers the baseline and the commits captured after it, each for <code>retentionSeconds</code> after a later one replaces it or capture ends. It does not cover earlier commits.</p>  |
| <code>endsAt</code> | <code>endsAt</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>When continuous capture ended. Absent while capture continues.</p>  |
| <code>earliestReadableAt</code> | <code>earliestReadableAt</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>The earliest readable instant. Absent together with latestReadableAt when nothing is readable. An earlier instant can also be selectable when the state it names is still retained.</p>  |
| <code>latestReadableAt</code> | <code>latestReadableAt</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>The newest settled readable instant, on the same terms as GetGraphHistory's. Absent together with earliestReadableAt. A query can name a later instant: until it is settled the query is refused with 409 <code>historyCommitPending</code>, so repeat the same request. After capture ends, a later instant can also be selectable while the state current when capture ended is still retained.</p>  |
| <code>retentionSeconds</code> | <code>retentionSeconds</code> | [HistoryRetentionSeconds](../shapes/HistoryRetentionSeconds.md) | Yes | — | range: <code>{&quot;max&quot;:3024000,&quot;min&quot;:3600}</code> | <p>The retention period governing this interval.</p>  |
