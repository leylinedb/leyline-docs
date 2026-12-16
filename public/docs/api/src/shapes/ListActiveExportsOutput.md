# ListActiveExportsOutput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>exports</code> | <code>exports</code> | [ActiveExportSlotList](../shapes/ActiveExportSlotList.md) | Yes | — | length: <code>{&quot;max&quot;:100,&quot;min&quot;:null}</code> | <p>The exports you can access that hold slots on this page.</p>  |
| <code>nextToken</code> | <code>nextToken</code> | [NextToken](../shapes/NextToken.md) | No | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9_.-]+$&quot;</code> | <p>Continue with this token until it is absent.</p>  |
