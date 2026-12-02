# CreateGraphRestoreJobInput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>clientToken</code> | <code>clientToken</code> | [ClientToken](../shapes/ClientToken.md) | No | — | length: <code>{&quot;max&quot;:128,&quot;min&quot;:8}</code>; pattern: <code>&quot;^[A-Za-z0-9._-]+$&quot;</code> | <p>Stable token for this logical request. Generated clients populate it when omitted; reuse it to retry after a lost response.</p>  |
| <code>source</code> | <code>source</code> | [GraphRestoreSource](../shapes/GraphRestoreSource.md) | Yes | — | — | <p>The backup or retained history selected for restoration.</p>  |
| <code>targetGraphName</code> | <code>targetGraphName</code> | [GraphName](../shapes/GraphName.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\s\\x00-\\x1F\\x7F-\\x9F]([^\\x00-\\x1F\\x7F-\\x9F]*[^\\s\\x00-\\x1F\\x7F-\\x9F])?$&quot;</code> | <p>The name of the restored graph, reserved while the restore runs.</p>  |
| <code>targetHomeRegion</code> | <code>targetHomeRegion</code> | [GraphHomeRegion](../shapes/GraphHomeRegion.md) | No | — | — | <p>Region for the new graph. Defaults to the source's region: the history's home region, or the region the backup was captured in. A region not served at admission is refused as an invalid <code>targetHomeRegion</code>; no job is accepted. If the region becomes unavailable after acceptance, the job can fail with <code>targetRegionUnavailable</code>.</p>  |
| <code>description</code> | <code>description</code> | [GraphDescription](../shapes/GraphDescription.md) | No | — | length: <code>{&quot;max&quot;:2000,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\x00-\\x08\\x0B\\x0C\\x0E-\\x1F\\x7F-\\x9F]*$&quot;</code> | <p>Description of the restored graph.</p>  |
