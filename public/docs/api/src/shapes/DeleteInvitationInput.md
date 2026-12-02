# DeleteInvitationInput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>invitationId</code> | <code>invitationId</code> | [InvitationId](../shapes/InvitationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^i_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The service-assigned invitation identifier.</p>  |
