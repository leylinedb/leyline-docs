# ImportPhase

<p>Which stage a running import has reached, in order.</p>
<p>Reported as a named stage rather than a percentage, which would imply more
precision than exists.</p>
<p>This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>SAMPLE</code> | <code>&quot;sample&quot;</code> | <p>Reading a sample of the input to plan the build.</p>  |
| <code>MAP</code> | <code>&quot;map&quot;</code> | <p>Reading the source files.</p>  |
| <code>REDUCE_NODES</code> | <code>&quot;reduceNodes&quot;</code> | <p>Assembling nodes.</p>  |
| <code>JOIN_EDGES</code> | <code>&quot;joinEdges&quot;</code> | <p>Matching edges to the nodes they connect.</p>  |
| <code>EMIT</code> | <code>&quot;emit&quot;</code> | <p>Writing the finished graph.</p>  |
| <code>FINALIZE</code> | <code>&quot;finalize&quot;</code> | <p>Making it available to query.</p>  |
