# OrganizationData

<p>One organization.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>id</code> | <code>id</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>revision</code> | <code>revision</code> | [Revision](../shapes/Revision.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[0-9A-Za-z]+$&quot;</code> | <p>Revision for conditional rename and deletion. A record without a prior revision reports <code>0</code>.</p>  |
| <code>name</code> | <code>name</code> | [OrganizationName](../shapes/OrganizationName.md) | Yes | — | length: <code>{&quot;max&quot;:200,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\x00-\\x1F\\x7F-\\x9F.:/\\\\@]+$&quot;</code> | <p>The organization's display name.</p>  |
| <code>homeRegion</code> | <code>homeRegion</code> | [GraphHomeRegion](../shapes/GraphHomeRegion.md) | Yes | — | — | <p>The default region for new graphs. At this home, Leyline writes changes to the organization's own records, including members, role bindings, service accounts, keys, invitations and settings. These records replicate to every serving region. Each graph's data lives in that graph's own home region. See <a href="../operations/API_ListRegions.md">ListRegions</a>.</p>  |
| <code>status</code> | <code>status</code> | [OrganizationStatus](../shapes/OrganizationStatus.md) | Yes | — | — | <p>Whether the organization permits normal work.</p>  |
| <code>graphQuota</code> | <code>graphQuota</code> | [ResourceQuota](../shapes/ResourceQuota.md) | No | — | — | <p>Graphs reserved, active, or retiring in this organization. A graph releases its slot only when retirement completes.</p>  |
| <code>createdAt</code> | <code>createdAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When the organization was created.</p>  |
| <code>updatedAt</code> | <code>updatedAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When the organization's own details last changed. Activity inside it — a graph created, a query run — does not move this.</p>  |
