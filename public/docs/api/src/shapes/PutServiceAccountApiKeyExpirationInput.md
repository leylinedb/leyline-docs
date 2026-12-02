# PutServiceAccountApiKeyExpirationInput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>serviceAccountId</code> | <code>serviceAccountId</code> | [ServiceAccountId](../shapes/ServiceAccountId.md) | Yes | — | length: <code>{&quot;max&quot;:29,&quot;min&quot;:29}</code>; pattern: <code>&quot;^sa_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The service-assigned identifier of this account.</p>  |
| <code>apiKeyId</code> | <code>apiKeyId</code> | [ApiKeyId](../shapes/ApiKeyId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^k_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The credential's service-assigned identifier.</p>  |
| <code>expiresAt</code> | <code>expiresAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When the credential stops authenticating, or absent without expiry.</p>  |
