# HistoryPolicyApplicationStatus

<p>Whether the graph's home region enforces the effective policy request.
applied and failed end one attempt; a new effective request starts pending.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>APPLIED</code> | <code>&quot;applied&quot;</code> | <p>The graph's home region captures and retains history under this revision, together with its group's current policy.</p>  |
| <code>PENDING</code> | <code>&quot;pending&quot;</code> | <p>A change to this policy, the group policy or the graph's group membership has been recorded and not yet reached the graph's home region. Retention in effect is still <code>effectiveRetentionSeconds</code>.</p>  |
| <code>FAILED</code> | <code>&quot;failed&quot;</code> | <p>This attempt did not complete. effectiveRetentionSeconds reports the retention still in effect; inspect failureReason.</p>  |
