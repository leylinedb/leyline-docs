# ResourceType

<p>What kind of thing an error refers to.</p>
<p>Modelled as named values rather than free text so that error handling can
branch on it safely.
This enum is open: new values can be added, so keep a value you do not know.
Treat a value you do not know as a thing you do not handle rather than as
a bug.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>ORGANIZATION</code> | <code>&quot;organization&quot;</code> | <p>An organization.</p>  |
| <code>GRAPH</code> | <code>&quot;graph&quot;</code> | <p>A graph.</p>  |
| <code>GRAPH_GROUP</code> | <code>&quot;graphGroup&quot;</code> | <p>A graph group.</p>  |
| <code>GRAPH_HISTORY</code> | <code>&quot;graphHistory&quot;</code> | <p>A retained graph history.</p>  |
| <code>GRAPH_BACKUP</code> | <code>&quot;graphBackup&quot;</code> | <p>A graph backup.</p>  |
| <code>GRAPH_BACKUP_SCHEDULE</code> | <code>&quot;graphBackupSchedule&quot;</code> | <p>A backup schedule.</p>  |
| <code>GRAPH_RESTORE_JOB</code> | <code>&quot;graphRestoreJob&quot;</code> | <p>A restore job.</p>  |
| <code>INDEX</code> | <code>&quot;index&quot;</code> | <p>A graph index.</p>  |
| <code>IMPORT</code> | <code>&quot;import&quot;</code> | <p>An import job.</p>  |
| <code>IMPORT_FILE</code> | <code>&quot;importFile&quot;</code> | <p>A declared import file.</p>  |
| <code>EXPORT</code> | <code>&quot;export&quot;</code> | <p>An export job.</p>  |
| <code>SERVICE_ACCOUNT</code> | <code>&quot;serviceAccount&quot;</code> | <p>A service account.</p>  |
| <code>API_KEY</code> | <code>&quot;apiKey&quot;</code> | <p>An API key.</p>  |
| <code>MEMBER</code> | <code>&quot;member&quot;</code> | <p>An organization membership.</p>  |
| <code>ROLE_BINDING</code> | <code>&quot;roleBinding&quot;</code> | <p>A principal's role binding.</p>  |
| <code>QUERY_JOB</code> | <code>&quot;queryJob&quot;</code> | <p>An asynchronous query job.</p>  |
| <code>WRITE</code> | <code>&quot;write&quot;</code> | <p>An accepted graph write.</p>  |
| <code>USER</code> | <code>&quot;user&quot;</code> | <p>A user profile.</p>  |
| <code>INVITATION</code> | <code>&quot;invitation&quot;</code> | <p>An organization invitation.</p>  |
| <code>NOTIFICATION</code> | <code>&quot;notification&quot;</code> | <p>A user notification.</p>  |
| <code>AUDIT_SEARCH</code> | <code>&quot;auditSearch&quot;</code> | <p>An asynchronous audit search.</p>  |
| <code>CREDIT_PURCHASE</code> | <code>&quot;creditPurchase&quot;</code> | <p>A credit purchase.</p>  |
