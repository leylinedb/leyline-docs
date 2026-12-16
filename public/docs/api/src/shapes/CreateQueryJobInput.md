# CreateQueryJobInput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>graphId</code> | <code>graphId</code> | [GraphId](../shapes/GraphId.md) | Yes | — | length: <code>{&quot;max&quot;:36,&quot;min&quot;:28}</code>; pattern: <code>&quot;^g_[0-9a-hjkmnp-tv-z]{26}(_([a-z]{3}-)?[a-z]{3})?$&quot;</code> | <p>The service-assigned graph identifier.</p>  |
| <code>query</code> | <code>query</code> | [QueryStatement](../shapes/QueryStatement.md) | Yes | — | length: <code>{&quot;max&quot;:10000,&quot;min&quot;:1}</code> | <p>The statement to run — same language as <a href="../operations/API_ExecuteQuery.md">ExecuteQuery</a>.</p>  |
| <code>readView</code> | <code>readView</code> | [GraphReadView](../shapes/GraphReadView.md) | No | — | — | <p>Select one committed state for the entire job. Historical views require a read-only statement and remain fixed across retries.</p>  |
| <code>clientToken</code> | <code>clientToken</code> | [ClientToken](../shapes/ClientToken.md) | No | — | length: <code>{&quot;max&quot;:128,&quot;min&quot;:8}</code>; pattern: <code>&quot;^[A-Za-z0-9._-]+$&quot;</code> | <p>Required for this logical submission, including every write job: the service refuses its absence before execution or admission with clientTokenRequired. Optional in the input model so generated clients populate it once per call and keep it across retries. Reuse it with identical inputs when replaying a lost response; different inputs are refused with clientTokenMismatch.</p>  |
| <code>maxCostMicroUsd</code> | <code>maxCostMicroUsd</code> | [AlgorithmJobMaxCostMicroUsd](../shapes/AlgorithmJobMaxCostMicroUsd.md) | No | — | range: <code>{&quot;max&quot;:500000000,&quot;min&quot;:10000}</code> | <p>Optional maximum customer cost for an algorithm <code>CALL</code> job, in millionths of a US dollar (uses the service default when omitted). Reserved as a balance hold at admission; the job stops before crossing this budget and billed compute units never exceed it. Rejected on non-algorithm Cypher query jobs.</p>  |
