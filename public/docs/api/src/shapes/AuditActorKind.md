# AuditActorKind

<p>What kind of caller made an audited call, as recorded.</p>
<p>A permissive string rather than the fixed <a href="../shapes/AuditActorType.md">AuditActorType</a> set, because
audit events are a historical record: a value recorded years ago must
still read back, whatever the current vocabulary is.</p>

Type: <code>string</code>.

Constraints: length: <code>{&quot;max&quot;:32,&quot;min&quot;:1}</code>.
