# GraphBackupExpirationChange

<p>Choose a new expiration timestamp or <code>never</code> to remove automatic expiry.</p>

Type: <code>union</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>expiresAt</code> | <code>expiresAt</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>The new expiration time.</p>  |
| <code>never</code> | <code>never</code> | <code>unit</code> | No | — | — | <p>Remove automatic expiration.</p>  |

A union carries exactly one member.
