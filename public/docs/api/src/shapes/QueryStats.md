# QueryStats

<p>What one query cost, and how long it took.</p>
<p><code>readUnits</code> is what you are billed and does not depend on caching: the same
query over the same data bills the same whether it was served warm or cold.</p>
<p><code>cold</code> and <code>graphOpenTimeMicroseconds</code> are advisory diagnostics that help
explain latency. Either can be absent, the same query can report different
values from one run to the next, and neither is a charge. Do not build
behaviour on them.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>executionTimeMicroseconds</code> | <code>executionTimeMicroseconds</code> | [Microseconds](../shapes/Microseconds.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Query execution time in microseconds, excluding network time and time spent opening the graph.</p>  |
| <code>graphOpenTimeMicroseconds</code> | <code>graphOpenTimeMicroseconds</code> | [Microseconds](../shapes/Microseconds.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Advisory. Time spent making the graph ready before the query ran, in microseconds. It can be above zero when <code>cold</code> is false, for example when the service checks for newer committed data.</p>  |
| <code>readUnits</code> | <code>readUnits</code> | [ReadUnits](../shapes/ReadUnits.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Read units billed for this query.</p> <p>One unit per 4 KiB of data the query needed, rounded up, counted once per distinct block however many times it was read, and regardless of whether it came from cache. For a write, an answer reports them when it is the first to report the commit; <a href="../operations/API_GetWrite.md">GetWrite</a> reports a queued write's units afterwards. An anchored read that proves a required relationship type absent from the graph's vocabulary and examines no graph data bills zero read units.</p>  |
| <code>cold</code> | <code>cold</code> | [ColdOpen](../shapes/ColdOpen.md) | No | — | — | <p>Advisory. Whether the graph had to be opened from storage before the query could run, rather than being open already.</p>  |
