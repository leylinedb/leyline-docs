# AuditConfigurationData

<p>An organization's audit settings.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>metadataReads</code> | <code>metadataReads</code> | [Enabled](../shapes/Enabled.md) | Yes | — | — | <p>Record metadata reads. Management events and authorization denials are always recorded.</p>  |
| <code>dataAccess</code> | <code>dataAccess</code> | [Enabled](../shapes/Enabled.md) | Yes | — | — | <p>Record graph queries, result access and data writes. Does not capture query text or data.</p>  |
| <code>updatedAt</code> | <code>updatedAt</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>When this setting was last changed. Absent if it has never been changed.</p>  |
| <code>updatedBy</code> | <code>updatedBy</code> | [PrincipalId](../shapes/PrincipalId.md) | No | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9][A-Za-z0-9_-]*$&quot;</code> | <p>Who last changed it. Absent if it has never been changed.</p>  |
