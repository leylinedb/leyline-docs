# IndexType

<p>The index's lookup method. <code>sorted</code> supports ordered property lookups.
<code>fullText</code> supports token and fuzzy search on a string property.</p>
<p>This enum is open: new values can be added, so keep a value you do not know.
Treat an index of a type you do not know as one you do not handle.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>SORTED</code> | <code>&quot;sorted&quot;</code> | <p>An ordered index over one property or a declared property tuple.</p>  |
| <code>FULL_TEXT</code> | <code>&quot;fullText&quot;</code> | <p>A token-search index over one string property.</p>  |
