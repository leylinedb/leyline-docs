# QueryJobData

<p>One query job, as the API reports it.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>id</code> | <code>id</code> | [QueryJobId](../shapes/QueryJobId.md) | Yes | — | length: <code>{&quot;max&quot;:29,&quot;min&quot;:28}</code>; pattern: <code>&quot;^(qj&#124;j)_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The service-assigned query job identifier.</p>  |
| <code>query</code> | <code>query</code> | [QueryStatement](../shapes/QueryStatement.md) | Yes | — | length: <code>{&quot;max&quot;:10000,&quot;min&quot;:1}</code> | <p>The Cypher statement submitted for this job.</p>  |
| <code>status</code> | <code>status</code> | [QueryJobStatus](../shapes/QueryJobStatus.md) | Yes | — | — | <p>The job's current state.</p>  |
| <code>failureReason</code> | <code>failureReason</code> | [QueryJobFailureReason](../shapes/QueryJobFailureReason.md) | No | — | — | <p>Why a <code>failed</code> job failed.</p>  |
| <code>result</code> | <code>result</code> | [QueryJobResult](../shapes/QueryJobResult.md) | No | — | — | <p>The result of a successful job. A node-property result identifies the property written to the graph. A row result identifies paginated rows and their expiry. Absent until the job succeeds.</p>  |
| <code>summary</code> | <code>summary</code> | [QueryJobSummary](../shapes/QueryJobSummary.md) | No | — | — | <p>Small algorithm-specific summary values. Per-node values are available through <code>result</code>, rather than included in this summary.</p>  |
| <code>estimatedReadUnits</code> | <code>estimatedReadUnits</code> | [ReadUnits](../shapes/ReadUnits.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Read units estimated at submission. Independent of prices, discounts, free allowances, and caching. Can be absent on older jobs.</p>  |
| <code>readUnits</code> | <code>readUnits</code> | [ReadUnits](../shapes/ReadUnits.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Read units metered for completed work, whether or not the job succeeded. Caching and service retries do not increase this value. Absent until the job ends, for a job stopped by a fault of the platform, on compute-unit-billed algorithm jobs, and on older jobs that did not record it.</p>  |
| <code>createdAt</code> | <code>createdAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When the job was accepted.</p>  |
| <code>updatedAt</code> | <code>updatedAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When the job's state last changed.</p>  |
| <code>usageOutcome</code> | <code>usageOutcome</code> | [JobUsageOutcome](../shapes/JobUsageOutcome.md) | No | — | — | <p>How the metered work ended. Present once the job has ended with a charge, including a job that failed after completing some work. Absent for a job stopped by a fault of the platform, which is not charged, and on older jobs that did not record it.</p>  |
| <code>computeUnits</code> | <code>computeUnits</code> | [ComputeUnits](../shapes/ComputeUnits.md) | No | — | range: <code>{&quot;max&quot;:9007199254740991,&quot;min&quot;:0}</code> | <p>Compute units metered on <code>algorithm.computeUnits</code> for completed algorithm work. Absent for non-algorithm query jobs, until the job ends, for a job stopped by a fault of the platform, and on older jobs billed in read units.</p>  |
| <code>maxCostMicroUsd</code> | <code>maxCostMicroUsd</code> | [AlgorithmJobMaxCostMicroUsd](../shapes/AlgorithmJobMaxCostMicroUsd.md) | No | — | range: <code>{&quot;max&quot;:500000000,&quot;min&quot;:10000}</code> | <p>Customer cost ceiling reserved for an algorithm job, in millionths of a US dollar. Absent on non-algorithm query jobs and on older jobs.</p>  |
