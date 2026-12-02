# ServiceAccountApiKeyData

<p>Account-owned credential metadata. Never contains a secret.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>serviceAccountId</code> | <code>serviceAccountId</code> | [ServiceAccountId](../shapes/ServiceAccountId.md) | Yes | — | length: <code>{&quot;max&quot;:29,&quot;min&quot;:29}</code>; pattern: <code>&quot;^sa_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The service-assigned identifier of this account.</p>  |
| <code>id</code> | <code>id</code> | [ApiKeyId](../shapes/ApiKeyId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^k_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The credential's service-assigned identifier.</p>  |
| <code>name</code> | <code>name</code> | [ApiKeyName](../shapes/ApiKeyName.md) | Yes | — | length: <code>{&quot;max&quot;:100,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\x00-\\x1F\\x7F-\\x9F]+$&quot;</code> | <p>A display label describing this credential's purpose.</p>  |
| <code>hint</code> | <code>hint</code> | [ApiKeyHint](../shapes/ApiKeyHint.md) | Yes | — | length: <code>{&quot;max&quot;:12,&quot;min&quot;:4}</code> | <p>A suffix that identifies the secret without revealing it.</p>  |
| <code>createdBy</code> | <code>createdBy</code> | [Actor](../shapes/Actor.md) | No | — | — | <p>The creator snapshot captured at creation.</p>  |
| <code>createdAt</code> | <code>createdAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When this credential was created.</p>  |
| <code>updatedAt</code> | <code>updatedAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When this credential's metadata last changed.</p>  |
| <code>lastUsedAt</code> | <code>lastUsedAt</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>The last recorded authentication. Absence does not prove the key is unused.</p>  |
| <code>expiresAt</code> | <code>expiresAt</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>When the credential stops authenticating, or absent without expiry.</p>  |
