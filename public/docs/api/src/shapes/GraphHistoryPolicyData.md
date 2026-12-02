# GraphHistoryPolicyData

<p>A graph retention configuration and its application at the graph home.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>revision</code> | <code>revision</code> | [Revision](../shapes/Revision.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[0-9A-Za-z]+$&quot;</code> | <p>This policy's revision. Pass it in <code>Leyline-Expected-Revision</code> to replace it.</p>  |
| <code>configuration</code> | <code>configuration</code> | [HistoryPolicy](../shapes/HistoryPolicy.md) | Yes | — | — | <p>The configured retention policy.</p>  |
| <code>status</code> | <code>status</code> | [HistoryPolicyApplicationStatus](../shapes/HistoryPolicyApplicationStatus.md) | Yes | — | — | <p>Whether the graph's home region enforces this revision. A new effective request starts <code>pending</code>; poll GetGraphHistoryPolicy until <code>applied</code> before relying on a change. New applications and retries stop five minutes after the effective request. An application already in flight may complete after that window. A request not applied and not in flight becomes <code>failed</code> with <code>applicationTimedOut</code>. Once failed, a delayed application cannot change the retention in effect. A group policy reaches each member separately; read the member graph's policy for its status.</p>  |
| <code>effectiveRetentionSeconds</code> | <code>effectiveRetentionSeconds</code> | [HistoryRetentionSeconds](../shapes/HistoryRetentionSeconds.md) | No | — | range: <code>{&quot;max&quot;:3024000,&quot;min&quot;:3600}</code> | <p>As read by GetGraphHistoryPolicy: the retention the graph's home region enforces, the longer of the graph and group policies. Absent while capture is off. A group requirement is a minimum; graph configuration cannot weaken it.</p>  |
| <code>historyId</code> | <code>historyId</code> | [GraphHistoryId](../shapes/GraphHistoryId.md) | No | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^h_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The history this graph's commits are retained in, once one exists.</p>  |
| <code>requestedAt</code> | <code>requestedAt</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>When this effective graph, group or membership request was recorded.</p>  |
| <code>updatedAt</code> | <code>updatedAt</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>When the application attempt last changed status.</p>  |
| <code>failureReason</code> | <code>failureReason</code> | [HistoryPolicyFailureReason](../shapes/HistoryPolicyFailureReason.md) | No | — | — | <p>Present only for failed. A new effective request starts another attempt.</p>  |
