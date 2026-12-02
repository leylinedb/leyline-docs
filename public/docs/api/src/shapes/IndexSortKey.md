# IndexSortKey

<p>A property and its sort direction in a composite index.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>property</code> | <code>property</code> | [PropertyName](../shapes/PropertyName.md) | Yes | — | length: <code>{&quot;max&quot;:63,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z][A-Za-z0-9_]{0,62}$&quot;</code> | <p>The property at this position in the index order.</p>  |
| <code>direction</code> | <code>direction</code> | [IndexSortDirection](../shapes/IndexSortDirection.md) | Yes | — | — | <p>The sort direction for this property.</p>  |
