# InvitationData

<p>An invitation's recipient, roles, status, delivery state, and expiration.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>id</code> | <code>id</code> | [InvitationId](../shapes/InvitationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^i_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The service-assigned invitation identifier.</p>  |
| <code>email</code> | <code>email</code> | [InvitationEmail](../shapes/InvitationEmail.md) | Yes | — | length: <code>{&quot;max&quot;:320,&quot;min&quot;:3}</code>; pattern: <code>&quot;^[^\\s@]+@[^\\s@]+$&quot;</code> | <p>The email address that must be verified to accept.</p>  |
| <code>assignments</code> | <code>assignments</code> | [InvitationAssignmentList](../shapes/InvitationAssignmentList.md) | Yes | — | length: <code>{&quot;max&quot;:10,&quot;min&quot;:1}</code> | <p>Roles applied when the invitation is accepted.</p>  |
| <code>status</code> | <code>status</code> | [InvitationStatus](../shapes/InvitationStatus.md) | Yes | — | — | <p>Whether the invitation can still be accepted.</p>  |
| <code>deliveryStatus</code> | <code>deliveryStatus</code> | [InvitationDeliveryStatus](../shapes/InvitationDeliveryStatus.md) | Yes | — | — | <p>The invitation email's delivery state.</p>  |
| <code>createdAt</code> | <code>createdAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When the invitation was created.</p>  |
| <code>expiresAt</code> | <code>expiresAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When a pending invitation stops being acceptable.</p>  |
| <code>acceptedAt</code> | <code>acceptedAt</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>When the invitation was accepted.</p>  |
| <code>revokedAt</code> | <code>revokedAt</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>When the invitation was revoked.</p>  |
