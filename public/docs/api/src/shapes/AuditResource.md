# AuditResource

<p>What an audited call was about.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>resourceType</code> | <code>resourceType</code> | [AuditResourceType](../shapes/AuditResourceType.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code> | <p>The resource category recorded with the event.</p>  |
| <code>resourceId</code> | <code>resourceId</code> | [ResourceId](../shapes/ResourceId.md) | Yes | — | length: <code>{&quot;max&quot;:256,&quot;min&quot;:1}</code> | <p>The identifier named by the call.</p>  |
| <code>label</code> | <code>label</code> | [RecordedLabel](../shapes/RecordedLabel.md) | No | — | length: <code>{&quot;max&quot;:320,&quot;min&quot;:1}</code> | <p>The resource name recorded with the event, when available. Later renames do not change it.</p>  |
