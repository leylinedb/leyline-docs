# InvitationStatus

<p>Whether an invitation can still be accepted.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>PENDING</code> | <code>&quot;pending&quot;</code> | <p>The invitation is awaiting acceptance.</p>  |
| <code>ACCEPTED</code> | <code>&quot;accepted&quot;</code> | <p>The invitee accepted and became a member.</p>  |
| <code>EXPIRED</code> | <code>&quot;expired&quot;</code> | <p>The acceptance window ended.</p>  |
| <code>REVOKED</code> | <code>&quot;revoked&quot;</code> | <p>The invitation was revoked and cannot be accepted.</p>  |
