# AuditActorId

<p>Who made an audited call: a <code>UserId</code>, an <code>ApiKeyId</code>, or the fixed name of
a Leyline process (<code>github-secret-scanning</code>). Events can record other identifiers, so any
letter or digit may start one, followed by letters, digits, <code>.</code>, <code>_</code> or <code>-</code>.</p>

Type: <code>string</code>.

Constraints: length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$&quot;</code>.
