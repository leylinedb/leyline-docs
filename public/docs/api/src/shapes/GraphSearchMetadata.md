# GraphSearchMetadata

<p>The metadata and observed labels available to graph search.
A <code>ready</code> status means search information is available; it can still
lag recent graph changes.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>status</code> | <code>status</code> | [GraphSearchStatus](../shapes/GraphSearchStatus.md) | Yes | — | — | <p>Whether searchable metadata is available.</p>  |
| <code>indexedAt</code> | <code>indexedAt</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>When the searchable metadata was last prepared.</p>  |
| <code>metadataCurrent</code> | <code>metadataCurrent</code> | [MetadataCurrent](../shapes/MetadataCurrent.md) | Yes | — | — | <p>Whether the searchable name and description reflect the graph's current metadata.</p>  |
| <code>observedNodeLabels</code> | <code>observedNodeLabels</code> | [GraphSearchLabels](../shapes/GraphSearchLabels.md) | Yes | — | length: <code>{&quot;max&quot;:32,&quot;min&quot;:null}</code> | <p>Node labels available for search; this list can be sampled or incomplete.</p>  |
| <code>labelsObservedAt</code> | <code>labelsObservedAt</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>When the node labels were observed.</p>  |
| <code>labelCoverage</code> | <code>labelCoverage</code> | [GraphSearchCoverage](../shapes/GraphSearchCoverage.md) | Yes | — | — | <p>How much data the label observation examined.</p>  |
| <code>labelsTruncated</code> | <code>labelsTruncated</code> | [Truncated](../shapes/Truncated.md) | Yes | — | — | <p>Whether more labels were observed than this list includes.</p>  |
| <code>labelsGeneration</code> | <code>labelsGeneration</code> | [GraphGeneration](../shapes/GraphGeneration.md) | No | — | range: <code>{&quot;max&quot;:9007199254740991,&quot;min&quot;:0}</code> | <p>The generation examined when the node labels were observed.</p>  |
