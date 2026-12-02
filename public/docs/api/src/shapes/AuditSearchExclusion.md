# AuditSearchExclusion

<p>One typed match to remove from an audit search.</p>
<p>Fields combine with AND and values inside a list combine with OR. For
example, <code>{ "actions": ["GetAuditSearch"] }</code> expresses
<code>action != GetAuditSearch</code>, while adding <code>outcomes: ["succeeded"]</code> to the
same predicate removes only successful polls. An empty predicate is
rejected by the service.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>actorType</code> | <code>actorType</code> | [AuditActorType](../shapes/AuditActorType.md) | No | — | — | <p>Exclude events by this actor type.</p>  |
| <code>actorId</code> | <code>actorId</code> | [AuditActorId](../shapes/AuditActorId.md) | No | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$&quot;</code> | <p>Exclude events by this actor identifier.</p>  |
| <code>actorText</code> | <code>actorText</code> | [AuditText](../shapes/AuditText.md) | No | — | length: <code>{&quot;max&quot;:320,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\x00-\\x1F\\x7F-\\x9F]+$&quot;</code> | <p>Match the actor name recorded with the event.</p>  |
| <code>actions</code> | <code>actions</code> | [AuditActionList](../shapes/AuditActionList.md) | No | — | length: <code>{&quot;max&quot;:20,&quot;min&quot;:1}</code> | <p>Operation names matching this exclusion.</p>  |
| <code>resourceType</code> | <code>resourceType</code> | [ResourceType](../shapes/ResourceType.md) | No | — | — | <p>Match this type on either the recorded target or the authorization scope. When an identifier is also supplied, both must match the same resource.</p>  |
| <code>resourceId</code> | <code>resourceId</code> | [AuditResourceId](../shapes/AuditResourceId.md) | No | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^([*]&#124;[A-Za-z0-9][A-Za-z0-9._-]{0,63})$&quot;</code> | <p>Match this identifier on either the recorded target or the authorization scope.</p>  |
| <code>resourceText</code> | <code>resourceText</code> | [AuditText](../shapes/AuditText.md) | No | — | length: <code>{&quot;max&quot;:320,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\x00-\\x1F\\x7F-\\x9F]+$&quot;</code> | <p>Match text in either the target or scope label or identifier.</p>  |
| <code>outcomes</code> | <code>outcomes</code> | [AuditOutcomeList](../shapes/AuditOutcomeList.md) | No | — | length: <code>{&quot;max&quot;:3,&quot;min&quot;:1}</code> | <p>Outcomes matching this exclusion.</p>  |
| <code>requestId</code> | <code>requestId</code> | [RequestId](../shapes/RequestId.md) | No | — | length: <code>{&quot;max&quot;:128,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[!-~]+$&quot;</code> | <p>Match this exact request identifier.</p>  |
