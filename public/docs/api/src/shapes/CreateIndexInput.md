# CreateIndexInput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>graphId</code> | <code>graphId</code> | [GraphId](../shapes/GraphId.md) | Yes | — | length: <code>{&quot;max&quot;:36,&quot;min&quot;:28}</code>; pattern: <code>&quot;^g_[0-9a-hjkmnp-tv-z]{26}(_([a-z]{3}-)?[a-z]{3})?$&quot;</code> | <p>The service-assigned graph identifier.</p>  |
| <code>indexId</code> | <code>indexId</code> | [IndexId](../shapes/IndexId.md) | Yes | — | length: <code>{&quot;max&quot;:63,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z][A-Za-z0-9_-]{0,62}$&quot;</code> | <p>The index name chosen at creation.</p>  |
| <code>indexType</code> | <code>indexType</code> | [IndexType](../shapes/IndexType.md) | No | — | — | <p>The lookup structure. Defaults to <code>sorted</code>. <code>fullText</code> supports exact token and bounded fuzzy search through CALL fulltext.search({...}). Text indexes omit label and order; a sorted index can coexist on the same property under a different name.</p>  |
| <code>property</code> | <code>property</code> | [PropertyName](../shapes/PropertyName.md) | Yes | — | length: <code>{&quot;max&quot;:63,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z][A-Za-z0-9_]{0,62}$&quot;</code> | <p>The property to index. For a composite index, the first property of <code>order</code>.</p> <p>A graph holds one <code>fullText</code> index per property. It holds one single-property <code>sorted</code> index per property across all labels, one per property for each label, and one composite index per label and <code>order</code>, directions included. Indexes that differ in type, label or order can share a property, each under its own name. Declaring under a second name what one of these already covers returns <a href="../shapes/ConflictException.md">ConflictException</a>.</p>  |
| <code>order</code> | <code>order</code> | [IndexOrder](../shapes/IndexOrder.md) | No | — | length: <code>{&quot;max&quot;:4,&quot;min&quot;:2}</code> | <p>The ordered property tuple for a composite sorted index. The first property must match <code>property</code>. Each component can have its own direction. Separate single-property indexes do not satisfy a composite order.</p>  |
| <code>label</code> | <code>label</code> | [LabelName](../shapes/LabelName.md) | No | — | length: <code>{&quot;max&quot;:63,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z][A-Za-z0-9_]{0,62}$&quot;</code> | <p>Index only nodes with this label. For example, a <code>Work</code>-scoped index on <code>year</code> supports <code>MATCH (n:Work) WHERE n.year = 2024</code>.</p> <p>Omit this field to index the property across all labels.</p>  |
