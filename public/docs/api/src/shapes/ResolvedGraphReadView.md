# ResolvedGraphReadView

<p>The exact committed state selected before query planning.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>historyId</code> | <code>historyId</code> | [GraphHistoryId](../shapes/GraphHistoryId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^h_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The history containing this committed state.</p>  |
| <code>generation</code> | <code>generation</code> | [GraphGeneration](../shapes/GraphGeneration.md) | Yes | — | range: <code>{&quot;max&quot;:9007199254740991,&quot;min&quot;:0}</code> | <p>The exact generation selected.</p>  |
| <code>committedAt</code> | <code>committedAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>The commit instant, to the microsecond. Timestamp selection requires this instant to remain inside retained capture; use <code>generation</code> to select this exact snapshot again while retained.</p>  |
