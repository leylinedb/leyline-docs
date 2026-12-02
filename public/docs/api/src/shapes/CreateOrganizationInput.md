# CreateOrganizationInput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>name</code> | <code>name</code> | [OrganizationName](../shapes/OrganizationName.md) | Yes | — | length: <code>{&quot;max&quot;:200,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\x00-\\x1F\\x7F-\\x9F.:/\\\\@]+$&quot;</code> | <p>The organization's display name.</p>  |
| <code>homeRegion</code> | <code>homeRegion</code> | [GraphHomeRegion](../shapes/GraphHomeRegion.md) | No | — | — | <p>The organization's home region. Defaults to <code>us-east-1</code>; see <a href="../operations/API_ListRegions.md">ListRegions</a>.</p>  |
| <code>clientToken</code> | <code>clientToken</code> | [ClientToken](../shapes/ClientToken.md) | No | — | length: <code>{&quot;max&quot;:128,&quot;min&quot;:8}</code>; pattern: <code>&quot;^[A-Za-z0-9._-]+$&quot;</code> | <p>A token for this logical request. Generated clients supply one when omitted. Reuse the same token and inputs when retrying a lost response.</p>  |
