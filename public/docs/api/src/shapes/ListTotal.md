# ListTotal

<p>The reported total across all pages. Check <code>accuracy</code> before treating
<code>count</code> as exact. Pages and totals can change as resources change.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>count</code> | <code>count</code> | [Count](../shapes/Count.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>The number of results across all pages, subject to <code>accuracy</code>.</p>  |
| <code>accuracy</code> | <code>accuracy</code> | [CountAccuracy](../shapes/CountAccuracy.md) | Yes | — | — | <p>Whether <code>count</code> was measured or estimated.</p>  |
