# CreateInvitationInput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>email</code> | <code>email</code> | [InvitationEmail](../shapes/InvitationEmail.md) | Yes | — | length: <code>{&quot;max&quot;:320,&quot;min&quot;:3}</code>; pattern: <code>&quot;^[^\\s@]+@[^\\s@]+$&quot;</code> | <p>The email address that must be verified to accept.</p>  |
| <code>assignments</code> | <code>assignments</code> | [InvitationAssignmentList](../shapes/InvitationAssignmentList.md) | Yes | — | length: <code>{&quot;max&quot;:10,&quot;min&quot;:1}</code> | <p>Roles applied when the invitation is accepted.</p>  |
| <code>expiresAt</code> | <code>expiresAt</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>Defaults to seven days from creation and may not exceed 30 days.</p>  |
| <code>clientToken</code> | <code>clientToken</code> | [ClientToken](../shapes/ClientToken.md) | No | — | length: <code>{&quot;max&quot;:128,&quot;min&quot;:8}</code>; pattern: <code>&quot;^[A-Za-z0-9._-]+$&quot;</code> | <p>A token for this logical request. Generated clients supply one when omitted. Reuse the same token and inputs when retrying a lost response.</p>  |
