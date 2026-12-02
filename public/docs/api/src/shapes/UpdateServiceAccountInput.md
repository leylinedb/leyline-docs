# UpdateServiceAccountInput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>serviceAccountId</code> | <code>serviceAccountId</code> | [ServiceAccountId](../shapes/ServiceAccountId.md) | Yes | — | length: <code>{&quot;max&quot;:29,&quot;min&quot;:29}</code>; pattern: <code>&quot;^sa_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The service-assigned identifier of this account.</p>  |
| <code>name</code> | <code>name</code> | [ServiceAccountName](../shapes/ServiceAccountName.md) | No | — | length: <code>{&quot;max&quot;:100,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\x00-\\x1F\\x7F-\\x9F]+$&quot;</code> | <p>A display label describing the workload.</p>  |
| <code>description</code> | <code>description</code> | [ServiceAccountDescription](../shapes/ServiceAccountDescription.md) | No | — | length: <code>{&quot;max&quot;:1000,&quot;min&quot;:1}</code> | <p>Omit to retain the description; send null to clear it.</p> <p>Send <code>null</code> to clear.</p>  <strong>Clearable:</strong> send <code>null</code> to clear; omit to leave unchanged. |
| <code>status</code> | <code>status</code> | [ServiceAccountStatus](../shapes/ServiceAccountStatus.md) | No | — | — | <p>Whether this account is enabled.</p>  |
| <code>expectedRevision</code> | <code>expectedRevision</code> | [Revision](../shapes/Revision.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[0-9A-Za-z]+$&quot;</code> | <p>The current revision returned by a read of the account.</p>  |
