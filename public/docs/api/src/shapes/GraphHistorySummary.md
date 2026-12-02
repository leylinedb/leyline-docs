# GraphHistorySummary

<p>One retained history, including the readable window at its home region.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>id</code> | <code>id</code> | [GraphHistoryId](../shapes/GraphHistoryId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^h_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The service-assigned history identifier.</p>  |
| <code>organizationId</code> | <code>organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>sourceGraphId</code> | <code>sourceGraphId</code> | [GraphId](../shapes/GraphId.md) | Yes | — | length: <code>{&quot;max&quot;:36,&quot;min&quot;:28}</code>; pattern: <code>&quot;^g_[0-9a-hjkmnp-tv-z]{26}(_([a-z]{3}-)?[a-z]{3})?$&quot;</code> | <p>The graph whose committed states this history retains.</p>  |
| <code>sourceGraphName</code> | <code>sourceGraphName</code> | [GraphName](../shapes/GraphName.md) | No | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\s\\x00-\\x1F\\x7F-\\x9F]([^\\x00-\\x1F\\x7F-\\x9F]*[^\\s\\x00-\\x1F\\x7F-\\x9F])?$&quot;</code> | <p>The source graph's current name, or the name it had when it was deleted. Absent only when the source graph's record is gone.</p>  |
| <code>homeRegion</code> | <code>homeRegion</code> | [GraphHomeRegion](../shapes/GraphHomeRegion.md) | Yes | — | — | <p>The region containing the retained history.</p>  |
| <code>createdAt</code> | <code>createdAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When this history was created.</p>  |
| <code>status</code> | <code>status</code> | [GraphHistoryStatus](../shapes/GraphHistoryStatus.md) | Yes | — | — | <p>Whether the source graph still exists and, if it does not, whether anything is still retained.</p>  |
| <code>retentionSeconds</code> | <code>retentionSeconds</code> | [HistoryRetentionSeconds](../shapes/HistoryRetentionSeconds.md) | No | — | range: <code>{&quot;max&quot;:3024000,&quot;min&quot;:3600}</code> | <p>The retention in effect, on the same terms as GetGraphHistory.</p>  |
| <code>earliestReadableAt</code> | <code>earliestReadableAt</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>The oldest selectable instant, on the same terms as GetGraphHistory.</p>  |
| <code>latestReadableAt</code> | <code>latestReadableAt</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>The newest selectable instant, on the same terms as GetGraphHistory.</p>  |
| <code>retiredAt</code> | <code>retiredAt</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>When the source graph was deleted. Absent while <code>active</code>.</p>  |
| <code>expiresAt</code> | <code>expiresAt</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>When retention ends or ended, on the same terms as GetGraphHistory.</p>  |
