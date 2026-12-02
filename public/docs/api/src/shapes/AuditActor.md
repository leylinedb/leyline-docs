# AuditActor

<p>Whoever made an audited call, as recorded at the moment they made it.</p>
<p>A record, not a reference, like <a href="../shapes/Actor.md">Actor</a>: the type and id are what the
caller was, and <code>label</code> is how they were known then.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>actorType</code> | <code>actorType</code> | [AuditActorKind](../shapes/AuditActorKind.md) | Yes | — | length: <code>{&quot;max&quot;:32,&quot;min&quot;:1}</code> | <p>What kind of caller the actor was, as recorded. A kind this version does not list reads back as recorded; the search filter takes the kinds <a href="../shapes/AuditActorType.md">AuditActorType</a> lists.</p>  |
| <code>actorId</code> | <code>actorId</code> | [AuditActorId](../shapes/AuditActorId.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$&quot;</code> | <p>The actor's identifier at the time of the event.</p>  |
| <code>label</code> | <code>label</code> | [RecordedLabel](../shapes/RecordedLabel.md) | No | — | length: <code>{&quot;max&quot;:320,&quot;min&quot;:1}</code> | <p>The server-derived name of the person or API key at the time, as in <a href="../shapes/Actor.md">Actor</a>. Absent when nothing was known.</p>  |
