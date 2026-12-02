# QueryJobFailureReason

<p>Why a job failed. Branch on this, never on a message.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>INVALID_STATEMENT</code> | <code>&quot;invalidStatement&quot;</code> | <p>The statement did not parse, is not a job statement, names an algorithm or argument value a job cannot run, or is wrong for the data it read (a type error, a parameter it never supplied). Fix the statement.</p>  |
| <code>SNAPSHOT_EXPIRED</code> | <code>&quot;snapshotExpired&quot;</code> | <p>The retained snapshot the job was pinned to lapsed before it finished. Submit the job again against a state still retained.</p>  |
| <code>LEASE_EXPIRED</code> | <code>&quot;leaseExpired&quot;</code> | <p>The job could not start or finish within its allowed ownership period. Submit a new job.</p>  |
| <code>ENQUEUE_FAILED</code> | <code>&quot;enqueueFailed&quot;</code> | <p>The job could not be scheduled. Submit a new job.</p>  |
| <code>PREFLIGHT_FAILED</code> | <code>&quot;preflightFailed&quot;</code> | <p>The graph could not be prepared for the job. Retry; if it repeats, contact support.</p>  |
| <code>ALGORITHM_FAILED</code> | <code>&quot;algorithmFailed&quot;</code> | <p>The algorithm did not complete for this snapshot.</p>  |
| <code>QUERY_FAILED</code> | <code>&quot;queryFailed&quot;</code> | <p>The read-only statement did not complete for this snapshot.</p>  |
| <code>RESULT_LIMIT_EXCEEDED</code> | <code>&quot;resultLimitExceeded&quot;</code> | <p>The statement builds or returns more rows than a job's result may hold. Narrow the statement.</p>  |
| <code>GRAPH_DELETED</code> | <code>&quot;graphDeleted&quot;</code> | <p>The graph was deleted before the job finished.</p>  |
| <code>COST_LIMIT_EXCEEDED</code> | <code>&quot;costLimitExceeded&quot;</code> | <p>The job stopped at its work ceiling, which bounds the work one job may do: an algorithm's cost, or the data a read-only statement examines. The work completed before the stop is metered. Narrow the job, or split it.</p>  |
| <code>HOP_LIMIT_EXCEEDED</code> | <code>&quot;hopLimitExceeded&quot;</code> | <p>The algorithm stopped at the limit on how many times one job may continue itself. The work completed before the stop is metered. Narrow the job, or split it.</p>  |
| <code>QUERY_TIMEOUT</code> | <code>&quot;queryTimeout&quot;</code> | <p>The statement ran out of its time budget. The work completed before the stop is metered. Narrow the statement.</p>  |
| <code>INTERNAL_ERROR</code> | <code>&quot;internalError&quot;</code> | <p>Something on the platform's side. Retry; if it repeats, contact support with the job id.</p>  |
