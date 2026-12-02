# GraphHistoryStatus

<p>Whether retained history belongs to a live or deleted source graph.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>ACTIVE</code> | <code>&quot;active&quot;</code> | <p>The source graph still exists.</p>  |
| <code>RETIRED</code> | <code>&quot;retired&quot;</code> | <p>The source graph was deleted and retained states remain readable until <code>expiresAt</code>.</p>  |
| <code>EXPIRED</code> | <code>&quot;expired&quot;</code> | <p>Retention after deletion has ended, or the deleted graph retained nothing. No new read or restore is accepted. This is the last state: an expired history can later be removed, and then answers 404.</p>  |
