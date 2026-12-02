# CreateServiceAccountApiKeyOutput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>secret</code> | <code>secret</code> | [ApiKeySecret](../shapes/ApiKeySecret.md) | No | — | length: <code>{&quot;max&quot;:200,&quot;min&quot;:20}</code> | <p>Shown only by the creating call, never a replay.</p>  <strong>Sensitive</strong> |
| <code>apiKey</code> | <code>apiKey</code> | [ServiceAccountApiKeyData](../shapes/ServiceAccountApiKeyData.md) | Yes | — | — | <p>The credential metadata and its immutable account identifier.</p>  |
