# ServiceAccountData

<p>One service account, including its immutable organization and identifier.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>id</code> | <code>id</code> | [ServiceAccountId](../shapes/ServiceAccountId.md) | Yes | — | length: <code>{&quot;max&quot;:29,&quot;min&quot;:29}</code>; pattern: <code>&quot;^sa_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The service-assigned identifier of this account.</p>  |
| <code>name</code> | <code>name</code> | [ServiceAccountName](../shapes/ServiceAccountName.md) | Yes | — | length: <code>{&quot;max&quot;:100,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\x00-\\x1F\\x7F-\\x9F]+$&quot;</code> | <p>A display label describing the workload.</p>  |
| <code>description</code> | <code>description</code> | [ServiceAccountDescription](../shapes/ServiceAccountDescription.md) | No | — | length: <code>{&quot;max&quot;:1000,&quot;min&quot;:1}</code> | <p>Optional details about the workload.</p>  |
| <code>status</code> | <code>status</code> | [ServiceAccountStatus](../shapes/ServiceAccountStatus.md) | Yes | — | — | <p>Whether this account is enabled.</p>  |
| <code>revision</code> | <code>revision</code> | [Revision](../shapes/Revision.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[0-9A-Za-z]+$&quot;</code> | <p>Opaque version of the account record.</p>  |
| <code>createdBy</code> | <code>createdBy</code> | [Actor](../shapes/Actor.md) | No | — | — | <p>The creator captured when the account was created.</p>  |
| <code>createdAt</code> | <code>createdAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When the account was created.</p>  |
| <code>updatedAt</code> | <code>updatedAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When the account record last changed.</p>  |
