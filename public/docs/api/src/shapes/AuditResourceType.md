# AuditResourceType

<p>What kind of thing an audited call was about.</p>
<p>A permissive string rather than the fixed <a href="../shapes/ResourceType.md">ResourceType</a> set, because audit
events are a historical record: a value recorded years ago must still read
back, whatever the current vocabulary is.</p>

Type: <code>string</code>.

Constraints: length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>.
