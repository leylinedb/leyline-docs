# GraphSearchCoverage

<p>How much graph data the searchable label observation examined.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>COMPLETE</code> | <code>&quot;complete&quot;</code> | <p>The observation examined the full graph state. The returned label list can still be truncated.</p>  |
| <code>SAMPLED</code> | <code>&quot;sampled&quot;</code> | <p>Labels were observed from a sample; others can be missing.</p>  |
| <code>UNKNOWN</code> | <code>&quot;unknown&quot;</code> | <p>Coverage of the label observation is unknown.</p>  |
