# GetGraphMetricsOutput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>periodSeconds</code> | <code>periodSeconds</code> | [MetricPeriodSeconds](../shapes/MetricPeriodSeconds.md) | Yes | — | range: <code>{&quot;max&quot;:3600,&quot;min&quot;:300}</code> | <p>The period width used, echoed so that a defaulted request says what it defaulted to.</p>  |
| <code>startsAfter</code> | <code>startsAfter</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>The window reported, after widening to whole periods.</p>  |
| <code>startsBefore</code> | <code>startsBefore</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>The exclusive end of the reported time window.</p>  |
| <code>completeBefore</code> | <code>completeBefore</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>Periods starting before this instant are final in normal operation: they have received all of their traffic. A delivery delayed by a fault can still add to one afterwards.</p>  |
| <code>summary</code> | <code>summary</code> | [MetricTotals](../shapes/MetricTotals.md) | Yes | — | — | <p>The whole window's traffic, whichever page this is.</p>  |
| <code>previousSummary</code> | <code>previousSummary</code> | [MetricTotals](../shapes/MetricTotals.md) | No | — | — | <p>The traffic of the equal-length window just before this one, for comparison. Absent when that window is wholly older than this period width is kept.</p>  |
| <code>periods</code> | <code>periods</code> | [MetricPeriodList](../shapes/MetricPeriodList.md) | Yes | — | length: <code>{&quot;max&quot;:2016,&quot;min&quot;:null}</code> | <p>Traffic periods in chronological order.</p>  |
| <code>nextToken</code> | <code>nextToken</code> | [NextToken](../shapes/NextToken.md) | No | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9_.-]+$&quot;</code> | <p>Present when there are more results. Absent on the last page.</p>  |
