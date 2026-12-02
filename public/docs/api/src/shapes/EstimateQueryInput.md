# EstimateQueryInput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>graphId</code> | <code>graphId</code> | [GraphId](../shapes/GraphId.md) | Yes | — | length: <code>{&quot;max&quot;:36,&quot;min&quot;:28}</code>; pattern: <code>&quot;^g_[0-9a-hjkmnp-tv-z]{26}(_([a-z]{3}-)?[a-z]{3})?$&quot;</code> | <p>The service-assigned graph identifier.</p>  |
| <code>query</code> | <code>query</code> | [QueryStatement](../shapes/QueryStatement.md) | Yes | — | length: <code>{&quot;max&quot;:10000,&quot;min&quot;:1}</code> | <p>The statement to estimate. Both interactive statements and the graph-algorithm <code>CALL</code> statements accepted by <a href="../operations/API_CreateQueryJob.md">CreateQueryJob</a> are supported.</p>  |
| <code>parameters</code> | <code>parameters</code> | [QueryParameters](../shapes/QueryParameters.md) | No | — | length: <code>{&quot;max&quot;:100,&quot;min&quot;:null}</code> | <p>Values for <code>$name</code> placeholders in an interactive statement. Query jobs do not accept parameters today, so a <code>CALL</code> estimate refuses a non-empty parameter map rather than estimating something the execution API cannot submit.</p>  |
| <code>readView</code> | <code>readView</code> | [GraphReadView](../shapes/GraphReadView.md) | No | — | — | <p>Select the state whose metadata is estimated. An estimate does not reserve that state.</p>  |
