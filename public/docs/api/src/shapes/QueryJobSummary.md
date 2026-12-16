# QueryJobSummary

<p>Bounded facts about an algorithm run.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>completedIterations</code> | <code>completedIterations</code> | [Count](../shapes/Count.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Algorithm iterations completed before convergence or the configured iteration limit.</p>  |
| <code>componentCount</code> | <code>componentCount</code> | [Count](../shapes/Count.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Distinct components found by weakly connected components.</p>  |
| <code>triangleCount</code> | <code>triangleCount</code> | [Count](../shapes/Count.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Distinct triangles in the graph, reported by <code>lcc</code> and <code>triangle_count</code>.</p>  |
| <code>notice</code> | <code>notice</code> | [QueryJobNotice](../shapes/QueryJobNotice.md) | No | — | length: <code>{&quot;max&quot;:256,&quot;min&quot;:1}</code> | <p>Optional note when an algorithm finished without failing after stopping early (for example, returning converged communities from completed hierarchy levels).</p>  |
