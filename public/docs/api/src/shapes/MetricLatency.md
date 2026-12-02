# MetricLatency

<p>Latency percentiles over the requests of one kind, as Leyline measured
them from receiving a request to having its response ready. Percentiles
are taken over every request in the period or window, never averaged
across periods. Each is approximate: exact to a bucket of a fixed
histogram.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>p50Microseconds</code> | <code>p50Microseconds</code> | [Microseconds](../shapes/Microseconds.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>The time within which half the requests were answered.</p>  |
| <code>p95Microseconds</code> | <code>p95Microseconds</code> | [Microseconds](../shapes/Microseconds.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>The time within which 95% of the requests were answered.</p>  |
| <code>p99Microseconds</code> | <code>p99Microseconds</code> | [Microseconds](../shapes/Microseconds.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>The time within which 99% of the requests were answered.</p>  |
