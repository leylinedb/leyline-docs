# ListUsageLineItemsOutput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>month</code> | <code>month</code> | [Month](../shapes/Month.md) | Yes | — | length: <code>{&quot;max&quot;:7,&quot;min&quot;:7}</code>; pattern: <code>&quot;^[0-9]{4}-(0[1-9]&#124;1[0-2])$&quot;</code> | <p>The month reported, echoed so that a defaulted request says what it defaulted to.</p>  |
| <code>lineItems</code> | <code>lineItems</code> | [UsageLineItemList](../shapes/UsageLineItemList.md) | Yes | — | length: <code>{&quot;max&quot;:100,&quot;min&quot;:null}</code> | <p>One entry per graph per day, oldest first.</p>  |
| <code>nextToken</code> | <code>nextToken</code> | [NextToken](../shapes/NextToken.md) | No | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9_.-]+$&quot;</code> | <p>Present when there are more results. Absent on the last page.</p>  |
