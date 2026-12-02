# ListMembersOutput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>members</code> | <code>members</code> | [MemberList](../shapes/MemberList.md) | Yes | — | length: <code>{&quot;max&quot;:100,&quot;min&quot;:null}</code> | <p>Organization memberships returned on this page.</p>  |
| <code>total</code> | <code>total</code> | [ListTotal](../shapes/ListTotal.md) | Yes | — | — | <p>How many members match in all, across every page — of the search when one was given, otherwise of the organization. Exact for any organization of ordinary size.</p>  |
| <code>nextToken</code> | <code>nextToken</code> | [NextToken](../shapes/NextToken.md) | No | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9_.-]+$&quot;</code> | <p>Present when there are more results. Absent on the last page.</p>  |
