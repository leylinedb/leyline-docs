# IndexData

<p>An index's definition, build state, storage size, and progress.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>indexType</code> | <code>indexType</code> | [IndexType](../shapes/IndexType.md) | Yes | — | — | <p>The index's lookup method.</p>  |
| <code>id</code> | <code>id</code> | [IndexId](../shapes/IndexId.md) | Yes | — | length: <code>{&quot;max&quot;:63,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z][A-Za-z0-9_-]{0,62}$&quot;</code> | <p>The identifier you chose.</p>  |
| <code>property</code> | <code>property</code> | [PropertyName](../shapes/PropertyName.md) | Yes | — | length: <code>{&quot;max&quot;:63,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z][A-Za-z0-9_]{0,62}$&quot;</code> | <p>The property this index covers.</p>  |
| <code>order</code> | <code>order</code> | [IndexOrder](../shapes/IndexOrder.md) | No | — | length: <code>{&quot;max&quot;:4,&quot;min&quot;:2}</code> | <p>The complete ordered tuple for a composite index. The first member's property must equal <code>property</code>. Omitted for a one-property index.</p>  |
| <code>label</code> | <code>label</code> | [LabelName](../shapes/LabelName.md) | No | — | length: <code>{&quot;max&quot;:63,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z][A-Za-z0-9_]{0,62}$&quot;</code> | <p>The node label this index is scoped to, or absent if it covers the property across every label.</p>  |
| <code>status</code> | <code>status</code> | [IndexStatus](../shapes/IndexStatus.md) | Yes | — | — | <p>Whether the index is ready for queries.</p>  |
| <code>createdAt</code> | <code>createdAt</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>When this index was declared. Omitted when no time was recorded.</p>  |
| <code>updatedAt</code> | <code>updatedAt</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>When its status last changed. Omitted when no time was recorded.</p>  |
| <code>failureReason</code> | <code>failureReason</code> | [IndexFailureReason](../shapes/IndexFailureReason.md) | No | — | — | <p>Why the build stopped. Present only with <code>createFailed</code>.</p>  |
| <code>sizeBytes</code> | <code>sizeBytes</code> | [ByteCount](../shapes/ByteCount.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>How much storage this index occupies, in bytes. Billed separately from the graph's data. Absent until first measured.</p>  |
| <code>buildPhase</code> | <code>buildPhase</code> | [IndexBuildPhase](../shapes/IndexBuildPhase.md) | No | — | — | <p>Which stage a running build has reached. Present only while <code>creating</code>.</p>  |
| <code>slicesCompleted</code> | <code>slicesCompleted</code> | [Count](../shapes/Count.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>How many units of build work have finished, out of <code>slicesTotal</code>. Present only during the <code>build</code> phase.</p>  |
| <code>slicesTotal</code> | <code>slicesTotal</code> | [Count](../shapes/Count.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>How many units of build work there are in total. Present only during the <code>build</code> phase.</p>  |
| <code>generation</code> | <code>generation</code> | [GraphGeneration](../shapes/GraphGeneration.md) | No | — | range: <code>{&quot;max&quot;:9007199254740991,&quot;min&quot;:0}</code> | <p>Present when <code>ready</code>. Pass this bound as <code>readView.atLeastGeneration</code> on a later read to ensure its snapshot includes the ready index. Omitted while creating or createFailed.</p>  |
