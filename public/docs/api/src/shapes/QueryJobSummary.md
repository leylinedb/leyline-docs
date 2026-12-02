# QueryJobSummary

<p>Bounded facts about an algorithm run.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>completedIterations</code> | <code>completedIterations</code> | [Count](../shapes/Count.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Algorithm iterations completed before convergence or the configured iteration limit.</p>  |
| <code>componentCount</code> | <code>componentCount</code> | [Count](../shapes/Count.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Distinct components found by weakly connected components.</p>  |
| <code>triangleCount</code> | <code>triangleCount</code> | [Count](../shapes/Count.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Distinct triangles found while computing local clustering coefficient.</p>  |
