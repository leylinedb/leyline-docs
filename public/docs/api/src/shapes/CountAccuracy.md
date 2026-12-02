# CountAccuracy

<p>How much to trust a count.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>EXACT</code> | <code>&quot;exact&quot;</code> | <p>Counted in full. Paging to the end yields exactly this many results, barring changes made while you page.</p>  |
| <code>APPROXIMATE</code> | <code>&quot;approximate&quot;</code> | <p>An estimated count. Continue through all pages if you need the complete result set; concurrent changes can still affect a listing.</p>  |
