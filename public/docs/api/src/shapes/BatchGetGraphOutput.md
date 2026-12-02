# BatchGetGraphOutput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>graphs</code> | <code>graphs</code> | [GraphSummaryList](../shapes/GraphSummaryList.md) | Yes | — | length: <code>{&quot;max&quot;:50,&quot;min&quot;:null}</code> | <p>Graphs returned on this page or by this batch.</p>  |
| <code>errors</code> | <code>errors</code> | [BatchGetGraphFailures](../shapes/BatchGetGraphFailures.md) | Yes | — | length: <code>{&quot;max&quot;:50,&quot;min&quot;:null}</code> | <p>Item-level failures, separate from the graphs returned.</p>  |
