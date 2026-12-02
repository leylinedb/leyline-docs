# ListGraphHistoryIntervalsOutput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>intervals</code> | <code>intervals</code> | [HistoryIntervalList](../shapes/HistoryIntervalList.md) | Yes | — | length: <code>{&quot;max&quot;:100,&quot;min&quot;:null}</code> | <p>Readable capture intervals returned on this page.</p>  |
| <code>nextToken</code> | <code>nextToken</code> | [NextToken](../shapes/NextToken.md) | No | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9_.-]+$&quot;</code> | <p>Present when more results remain. Pass it into the next request; absent on the last page.</p>  |
