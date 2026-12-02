# AuditSearchData

<p>An audit search's status, selected range, and expiration.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>id</code> | <code>id</code> | [AuditSearchId](../shapes/AuditSearchId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^s_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The identifier returned when the search was started.</p>  |
| <code>status</code> | <code>status</code> | [AuditSearchStatus](../shapes/AuditSearchStatus.md) | Yes | — | — | <p>The search's current state.</p>  |
| <code>createdAt</code> | <code>createdAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When the search was created.</p>  |
| <code>expiresAt</code> | <code>expiresAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When search state and results expire.</p>  |
| <code>failureReason</code> | <code>failureReason</code> | [AuditSearchFailureReason](../shapes/AuditSearchFailureReason.md) | No | — | — | <p>Why the search failed. Present only with <code>failed</code>.</p>  |
| <code>completedAt</code> | <code>completedAt</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>When the search reached its final state. Present only once it has succeeded or failed; a final state does not change.</p>  |
| <code>deadlineAt</code> | <code>deadlineAt</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>The instant by which the search must finish. A search still running then fails with <code>deadlineExceeded</code>.</p>  |
| <code>occurredAfter</code> | <code>occurredAfter</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>The inclusive start of the effective range. Absent for searches created before ranges were recorded.</p>  |
| <code>occurredBefore</code> | <code>occurredBefore</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>The exclusive end of the effective range. Defaults are resolved once at admission. Absent for searches created before ranges were recorded.</p>  |
