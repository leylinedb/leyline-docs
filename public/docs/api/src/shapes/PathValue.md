# PathValue

<p>A path in a query result.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>nodes</code> | <code>nodes</code> | [PathNodes](../shapes/PathNodes.md) | Yes | — | length: <code>{&quot;max&quot;:116509,&quot;min&quot;:null}</code> | <p>The keys of the nodes the path visits, in the order it walks them: one more than the relationships, so a path of no relationships is its one node. Hop <code>i</code> runs from <code>nodes[i]</code> to <code>nodes[i + 1]</code>.</p>  |
| <code>relationships</code> | <code>relationships</code> | [PathRelationships](../shapes/PathRelationships.md) | Yes | — | length: <code>{&quot;max&quot;:116508,&quot;min&quot;:null}</code> | <p>The path's relationships, in the order the path walks them. Each keeps its own <code>src</code> and <code>dst</code>, so a hop walked against its direction has <code>src</code> equal to <code>nodes[i + 1]</code> and <code>dst</code> equal to <code>nodes[i]</code>.</p>  |
