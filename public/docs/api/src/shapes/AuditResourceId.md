# AuditResourceId

<p>An identifier used to filter audit events: an organization, graph,
group, history, API key, or user identifier, or <code>*</code>.
Historical events can contain older identifier formats.</p>

Type: <code>string</code>.

Constraints: length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^([*]&#124;[A-Za-z0-9][A-Za-z0-9._-]{0,63})$&quot;</code>.
