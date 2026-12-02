# OrganizationId

<p>Identifies one organization.</p>
<p>Assigned when the organization is created and never changes: <code>o_</code> and a
ULID. Treat it as opaque: it is a handle, not a name, and nothing in its
text is meant to be parsed or relied on.</p>

Type: <code>string</code>.

Constraints: length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code>.
