# RejectedWrites

<p>How many queued writes were rejected for each reason. See
<code>rejectedWrites</code> in <a href="../shapes/MetricPeriod.md">MetricPeriod</a> and <a href="../shapes/MetricTotals.md">MetricTotals</a>, and
<a href="../shapes/WriteRejectionReason.md">WriteRejectionReason</a> for what each reason means.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>statementRefused</code> | <code>statementRefused</code> | [Count](../shapes/Count.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Writes the graph refused when the writer ran their statements: <code>statementRefused</code>.</p>  |
| <code>inputUnavailable</code> | <code>inputUnavailable</code> | [Count](../shapes/Count.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Writes whose stored request could not be read back: <code>inputUnavailable</code>.</p>  |
| <code>processingExhausted</code> | <code>processingExhausted</code> | [Count](../shapes/Count.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Writes the writer could not apply within its processing attempts: <code>processingExhausted</code>.</p>  |
| <code>clientTokenReused</code> | <code>clientTokenReused</code> | [Count](../shapes/Count.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Writes whose <code>clientToken</code> already named a different request: <code>clientTokenReused</code>.</p>  |
