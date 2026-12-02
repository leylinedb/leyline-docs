# JobsFinished

<p>How many jobs of one kind ended in one way, and how long they took in all.
See <code>jobsFinished</code> in <a href="../shapes/MetricPeriod.md">MetricPeriod</a> and <a href="../shapes/MetricTotals.md">MetricTotals</a>.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>kind</code> | <code>kind</code> | [JobKind](../shapes/JobKind.md) | Yes | — | — | <p>What the jobs were.</p>  |
| <code>outcome</code> | <code>outcome</code> | [JobOutcome](../shapes/JobOutcome.md) | Yes | — | — | <p>How they ended.</p>  |
| <code>count</code> | <code>count</code> | [Count](../shapes/Count.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>The jobs that ended this way.</p>  |
| <code>totalSeconds</code> | <code>totalSeconds</code> | [Count](../shapes/Count.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>The seconds those jobs took in all. Each is counted from when the job was created to when it reached its terminal state, rounded to the nearest second, as the job reports them: <code>createdAt</code> to <code>updatedAt</code> for query jobs, history query jobs, algorithm runs and imports, and <code>createdAt</code> to <code>completedAt</code> for backups and restores. Divide by <code>count</code> for the average.</p>  |
