# GraphSchemaPreview

<p>An observed sample of graph labels, edges, and properties.</p>
<p>The preview can lag graph changes and is not a declared schema.
Check <code>coverage</code>, <code>freshness</code>, and <code>truncated</code> before using it.
An absent item does not establish that it is absent from the graph.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>status</code> | <code>status</code> | [SchemaPreviewStatus](../shapes/SchemaPreviewStatus.md) | Yes | — | — | <p>Whether a preview is available.</p>  |
| <code>refreshing</code> | <code>refreshing</code> | [Refreshing](../shapes/Refreshing.md) | Yes | — | — | <p>Whether a preview refresh is pending or running.</p>  |
| <code>freshness</code> | <code>freshness</code> | [SchemaPreviewFreshness](../shapes/SchemaPreviewFreshness.md) | Yes | — | — | <p>Whether the preview reflects the current observed graph state.</p>  |
| <code>computedAt</code> | <code>computedAt</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>When the preview was computed.</p>  |
| <code>coverage</code> | <code>coverage</code> | [SchemaPreviewCoverage](../shapes/SchemaPreviewCoverage.md) | No | — | — | <p>Present only with a successfully produced observation.</p>  |
| <code>truncated</code> | <code>truncated</code> | [Truncated](../shapes/Truncated.md) | Yes | — | — | <p>Output clipping is independent of how much source data was examined.</p>  |
| <code>nodes</code> | <code>nodes</code> | [SchemaPreviewNodeList](../shapes/SchemaPreviewNodeList.md) | Yes | — | length: <code>{&quot;max&quot;:32,&quot;min&quot;:0}</code> | <p>Observed node-label categories, up to the preview limit.</p>  |
| <code>edges</code> | <code>edges</code> | [SchemaPreviewEdgeList](../shapes/SchemaPreviewEdgeList.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:0}</code> | <p>Observed edge categories, up to the preview limit.</p>  |
| <code>vocabulary</code> | <code>vocabulary</code> | [SchemaVocabulary](../shapes/SchemaVocabulary.md) | No | — | — | <p>Observed node labels, edge types, and property names. Present after a successful observation. The vocabulary describes stored data; it does not constrain future writes.</p>  |
| <code>generation</code> | <code>generation</code> | [GraphGeneration](../shapes/GraphGeneration.md) | No | — | range: <code>{&quot;max&quot;:9007199254740991,&quot;min&quot;:0}</code> | <p>The graph generation examined by this preview.</p>  |
