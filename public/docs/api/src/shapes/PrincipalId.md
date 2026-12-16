# PrincipalId

<p>Identifies a person (<a href="../shapes/UserId.md">UserId</a>) or a service account (<a href="../shapes/ServiceAccountId.md">ServiceAccountId</a>).
Historical references may identify a retired API key (<a href="../shapes/ApiKeyId.md">ApiKeyId</a>). Treat
the identifier as opaque.</p>

Type: <code>string</code>.

Constraints: length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9][A-Za-z0-9_-]*$&quot;</code>.
