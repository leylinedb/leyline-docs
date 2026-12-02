# ApiKeyCredentialPolicy

<p>API-key admission rules; existing keys retain their expiry until edited.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>maxLifetimeSeconds</code> | <code>maxLifetimeSeconds</code> | [ApiKeyMaxLifetimeSeconds](../shapes/ApiKeyMaxLifetimeSeconds.md) | Yes | — | range: <code>{&quot;max&quot;:315360000,&quot;min&quot;:3600}</code> | <p>Maximum credential age, measured from creation on mint and expiry changes.</p>  |
