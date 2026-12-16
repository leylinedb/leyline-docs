# TestImportSourceInput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization whose resources this request addresses.</p>  |
| <code>s3Source</code> | <code>s3Source</code> | [S3ImportSource](../shapes/S3ImportSource.md) | Yes | — | — | <p>The S3 bucket, prefix, and role configuration to check.</p>  |
| <code>graphId</code> | <code>graphId</code> | [GraphId](../shapes/GraphId.md) | No | — | length: <code>{&quot;max&quot;:36,&quot;min&quot;:28}</code>; pattern: <code>&quot;^g_[0-9a-hjkmnp-tv-z]{26}(_([a-z]{3}-)?[a-z]{3})?$&quot;</code> | <p>The graph you will import the source into. Omit it before you have chosen one.</p>  |
| <code>probeObject</code> | <code>probeObject</code> | [ProbeImportSourceObject](../shapes/ProbeImportSourceObject.md) | No | — | — | <p>Read a bounded sample from one discovered object. Defaults to false.</p>  |
