# GraphData

<p>One graph.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>id</code> | <code>id</code> | [GraphId](../shapes/GraphId.md) | Yes | — | length: <code>{&quot;max&quot;:36,&quot;min&quot;:28}</code>; pattern: <code>&quot;^g_[0-9a-hjkmnp-tv-z]{26}(_([a-z]{3}-)?[a-z]{3})?$&quot;</code> | <p>The identifier Leyline assigned. Every request addresses the graph by it.</p>  |
| <code>homeRegion</code> | <code>homeRegion</code> | [GraphHomeRegion](../shapes/GraphHomeRegion.md) | Yes | — | — | <p>The region holding this graph's data. Every graph has one.</p>  |
| <code>groupId</code> | <code>groupId</code> | [GraphGroupId](../shapes/GraphGroupId.md) | No | — | length: <code>{&quot;max&quot;:29,&quot;min&quot;:29}</code>; pattern: <code>&quot;^gg_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>Absent for an ungrouped graph. Membership does not grant graph access.</p>  |
| <code>membershipRevision</code> | <code>membershipRevision</code> | [Revision](../shapes/Revision.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[0-9A-Za-z]+$&quot;</code> | <p>Changes only when group membership changes.</p>  |
| <code>name</code> | <code>name</code> | [GraphName](../shapes/GraphName.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\s\\x00-\\x1F\\x7F-\\x9F]([^\\x00-\\x1F\\x7F-\\x9F]*[^\\s\\x00-\\x1F\\x7F-\\x9F])?$&quot;</code> | <p>The graph's display name, unique within the organization.</p>  |
| <code>description</code> | <code>description</code> | [GraphDescription](../shapes/GraphDescription.md) | No | — | length: <code>{&quot;max&quot;:2000,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\x00-\\x08\\x0B\\x0C\\x0E-\\x1F\\x7F-\\x9F]*$&quot;</code> | <p>Absent when no description is set.</p>  |
| <code>createdAt</code> | <code>createdAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When the graph was created.</p>  |
| <code>updatedAt</code> | <code>updatedAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When this graph's details or contents last changed. A newly created graph reports the same value as <code>createdAt</code>.</p>  |
| <code>generation</code> | <code>generation</code> | [GraphGeneration](../shapes/GraphGeneration.md) | Yes | — | range: <code>{&quot;max&quot;:9007199254740991,&quot;min&quot;:0}</code> | <p>The last reported version of the graph's contents.</p> <p>This value can lag recently committed writes. For read-your-writes, pass the generation returned by the write as <code>readView.atLeastGeneration</code> to <a href="../operations/API_ExecuteQuery.md">ExecuteQuery</a>, rather than relying on graph metadata.</p>  |
| <code>nodeCount</code> | <code>nodeCount</code> | [Count](../shapes/Count.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>How many nodes the graph holds as of <code>generation</code>, which can trail the newest synchronous writes on the same terms.</p>  |
| <code>edgeCount</code> | <code>edgeCount</code> | [Count](../shapes/Count.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>How many edges the graph holds as of <code>generation</code>, which can trail the newest synchronous writes on the same terms.</p>  |
| <code>sizeBytes</code> | <code>sizeBytes</code> | [ByteCount](../shapes/ByteCount.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>How much storage this graph's data occupies, in bytes, not counting its indexes — those are billed separately and reported on each index.</p> <p>Absent until it has first been measured, rather than reported as zero.</p>  |
| <code>indexBytes</code> | <code>indexBytes</code> | [ByteCount](../shapes/ByteCount.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>How much storage this graph's indexes occupy in total, in bytes. Add it to <code>sizeBytes</code> for the whole footprint.</p> <p>Absent on the same terms as <code>sizeBytes</code>.</p>  |
| <code>importSummary</code> | <code>importSummary</code> | [GraphImportSummary](../shapes/GraphImportSummary.md) | No | — | — | <p>A summary of recent imports. It can be absent, pending, or outdated. Use <a href="../operations/API_GetImport.md">GetImport</a> for import state.</p>  |
| <code>schemaPreview</code> | <code>schemaPreview</code> | [GraphSchemaPreview](../shapes/GraphSchemaPreview.md) | No | — | — | <p>An observed preview of labels, relationships, and properties.</p>  |
| <code>searchMetadata</code> | <code>searchMetadata</code> | [GraphSearchMetadata](../shapes/GraphSearchMetadata.md) | No | — | — | <p>Search observation used for discovery. Present on searched/pinned pages.</p>  |
| <code>historyId</code> | <code>historyId</code> | [GraphHistoryId](../shapes/GraphHistoryId.md) | No | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^h_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The history this graph's commits are retained in. Reported by GetGraph once the graph has a history identity, which any read or policy of it establishes; absent from listings and batch reads, and from a graph nothing has yet retained.</p>  |
