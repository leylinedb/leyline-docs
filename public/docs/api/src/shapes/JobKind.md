# JobKind

<p>What a job was.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>QUERY_JOB</code> | <code>&quot;queryJob&quot;</code> | <p>A job run with <a href="../operations/API_CreateQueryJob.md">CreateQueryJob</a> that only reads the graph: a read-only statement or an algorithm call that writes no property.</p>  |
| <code>HISTORY_QUERY_JOB</code> | <code>&quot;historyQueryJob&quot;</code> | <p>A read-only job run against retained history.</p>  |
| <code>ALGORITHM_RUN</code> | <code>&quot;algorithmRun&quot;</code> | <p>A job run with <a href="../operations/API_CreateQueryJob.md">CreateQueryJob</a> that calls an algorithm with a <code>writeProperty</code>, which writes its result to a node property.</p>  |
| <code>IMPORT</code> | <code>&quot;import&quot;</code> | <p>An import into a graph, created with <a href="../operations/API_CreateImport.md">CreateImport</a>. Counted when it reaches <code>done</code>, <code>failed</code> or <code>cancelled</code>.</p>  |
| <code>BACKUP</code> | <code>&quot;backup&quot;</code> | <p>A backup of a graph, made with <a href="../operations/API_CreateGraphBackup.md">CreateGraphBackup</a> or by a schedule. Counted when it reaches available or failed, and not again when it later expires or is deleted.</p>  |
| <code>RESTORE</code> | <code>&quot;restore&quot;</code> | <p>A restore job, made with <a href="../operations/API_CreateGraphRestoreJob.md">CreateGraphRestoreJob</a>, from a backup or from retained history. Counted when it reaches succeeded or failed, for the organization and never for a graph.</p>  |
