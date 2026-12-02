# RegionSummary

<p>One entry in the region catalogue: a region Leyline serves from, what it
is called, and what it does.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>region</code> | <code>region</code> | [GraphHomeRegion](../shapes/GraphHomeRegion.md) | Yes | — | — | <p>The region identifier.</p>  |
| <code>displayName</code> | <code>displayName</code> | [RegionDisplayName](../shapes/RegionDisplayName.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code> | <p>A label for people, in the form cloud consoles use: "Europe (Ireland)".</p>  |
| <code>status</code> | <code>status</code> | [RegionStatus](../shapes/RegionStatus.md) | Yes | — | — | <p>Whether the region is serving requests.</p>  |
| <code>capabilities</code> | <code>capabilities</code> | [RegionCapabilityList](../shapes/RegionCapabilityList.md) | Yes | — | length: <code>{&quot;max&quot;:2,&quot;min&quot;:1}</code> | <p>What the region does. Every listed region can be a graph's home; the control region additionally serves organization, member, key and role operations for everyone. Ordered <code>control</code> before <code>graphHome</code>.</p>  |
