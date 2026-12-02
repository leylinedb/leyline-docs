# HistoricalReadView

<p>A retained committed state, selected without falling forward to newer data.</p>
<p><code>generation</code> is exact. <code>timestamp</code> selects the newest commit at or before
an instant within retained capture, naming the instant to the microsecond:
RFC 3339 text with up to six fractional digits, such as a commit's
<code>committedAt</code>. A <code>timestamp</code> too recent to select a stable commit is
refused with 409 <code>historyCommitPending</code>; repeat the same request
unchanged after <code>Retry-After</code>.
Pass back <code>generation</code> for an exact snapshot, including a baseline whose
commit instant precedes capture or has aged outside the readable range.</p>

Type: <code>union</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>generation</code> | <code>generation</code> | [GraphGeneration](../shapes/GraphGeneration.md) | No | — | range: <code>{&quot;max&quot;:9007199254740991,&quot;min&quot;:0}</code> | <p>Read this exact retained generation.</p>  |
| <code>timestamp</code> | <code>timestamp</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>Read the newest commit at or before this UTC time within retained capture.</p> <p>If this instant is not yet settled, the request returns 409 <code>ConflictException</code> with reason <code>historyCommitPending</code>. Wait for <code>Retry-After</code>, then retry the same request unchanged.</p>  |

A union carries exactly one member.
