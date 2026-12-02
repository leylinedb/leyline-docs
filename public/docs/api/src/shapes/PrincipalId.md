# PrincipalId

<p>Identifies a person (<a href="../shapes/UserId.md">UserId</a>), an API key (<a href="../shapes/ApiKeyId.md">ApiKeyId</a>), or a service
account (<a href="../shapes/ServiceAccountId.md">ServiceAccountId</a>). Treat it as opaque; the member that holds it
says which kind it is.</p>

Type: <code>string</code>.

Constraints: length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9][A-Za-z0-9_-]*$&quot;</code>.
