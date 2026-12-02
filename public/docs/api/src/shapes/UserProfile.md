# UserProfile

<p>A person, as other members of their organization see them.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>revision</code> | <code>revision</code> | [Revision](../shapes/Revision.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[0-9A-Za-z]+$&quot;</code> | <p>Revision for conditional profile updates. A profile that was never updated reports <code>0</code>.</p>  |
| <code>id</code> | <code>id</code> | [UserId](../shapes/UserId.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9][A-Za-z0-9_-]*$&quot;</code> | <p>The user's service-assigned identifier.</p>  |
| <code>displayName</code> | <code>displayName</code> | [DisplayName](../shapes/DisplayName.md) | Yes | — | length: <code>{&quot;max&quot;:200,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\x00-\\x1F\\x7F-\\x9F.:/\\\\@]+$&quot;</code> | <p>The name shown to other organization members.</p>  |
| <code>email</code> | <code>email</code> | [EmailAddress](../shapes/EmailAddress.md) | Yes | — | length: <code>{&quot;max&quot;:320,&quot;min&quot;:3}</code> | <p>The user's email address.</p>  |
| <code>emailStatus</code> | <code>emailStatus</code> | [EmailStatus](../shapes/EmailStatus.md) | Yes | — | — | <p>Whether this address has been confirmed. An unverified address can still be signed in with; it just has not been proven to reach anyone.</p>  |
