# ListRoleBindingsOutput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>roleBindings</code> | <code>roleBindings</code> | [RoleBindingList](../shapes/RoleBindingList.md) | Yes | — | length: <code>{&quot;max&quot;:100,&quot;min&quot;:null}</code> | <p>Role bindings returned on this page.</p>  |
| <code>total</code> | <code>total</code> | [ListTotal](../shapes/ListTotal.md) | Yes | — | — | <p>The total matching bindings across all pages, subject to <code>accuracy</code>. Scope-filtered and organization-wide counts can lag recent changes.</p>  |
| <code>nextToken</code> | <code>nextToken</code> | [NextToken](../shapes/NextToken.md) | No | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9_.-]+$&quot;</code> | <p>Present when there are more results. Absent on the last page.</p>  |
