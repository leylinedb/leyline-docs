# GraphReadView

<p>Select the committed graph state to read.</p>
<p>Omission or <code>latest</code> selects the newest state currently visible to the
service. It can lag a commit that another request just made, and
successive <code>latest</code> reads are not guaranteed to be monotonic: a later
request can be served an older state than an earlier one. To read your
own writes, pass the highest <code>generation</code> you have seen for the
graph as <code>atLeastGeneration</code>; the selected state is at least that new.</p>
<p>Use <code>generation</code> to select an exact retained state. <code>timestamp</code> selects
the newest commit at or before an instant within a retained capture
interval. It names the instant to the microsecond: RFC 3339 text with up
to six fractional digits, such as a commit's <code>committedAt</code>.
A <code>timestamp</code> too recent to select a stable commit is refused with
409 <code>historyCommitPending</code>; repeat the same request unchanged after
<code>Retry-After</code>. That is distinct from <code>generationNotReached</code>, which means
the graph has not reached the generation <code>atLeastGeneration</code> asked for.</p>
<p>Exact generations and timestamps require history read access as well as
graph read access. <code>latest</code> and <code>atLeastGeneration</code> need graph read
access only. Writes can use only <code>latest</code>.</p>

Type: <code>union</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>latest</code> | <code>latest</code> | <code>unit</code> | No | — | — | <p>Read the newest committed state currently visible.</p>  |
| <code>atLeastGeneration</code> | <code>atLeastGeneration</code> | [GraphGeneration](../shapes/GraphGeneration.md) | No | — | range: <code>{&quot;max&quot;:9007199254740991,&quot;min&quot;:0}</code> | <p>Read this generation or a newer committed state.</p>  |
| <code>generation</code> | <code>generation</code> | [GraphGeneration](../shapes/GraphGeneration.md) | No | — | range: <code>{&quot;max&quot;:9007199254740991,&quot;min&quot;:0}</code> | <p>Read this exact retained generation.</p>  |
| <code>timestamp</code> | <code>timestamp</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>Read the newest retained commit at or before this UTC time.</p> <p>If this instant is not yet settled, the request returns 409 <code>ConflictException</code> with reason <code>historyCommitPending</code>. Wait for <code>Retry-After</code>, then retry the same request unchanged.</p>  |

A union carries exactly one member.
