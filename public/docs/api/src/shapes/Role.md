# Role

<p>Product roles assigned through role bindings. Permissions from all
applicable roles combine.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>OWNER</code> | <code>&quot;owner&quot;</code> | <p>Every organization-scoped action — membership, keys, role bindings, settings, usage, audit, backups and schedules, and reading and restoring retained histories — including owner and access-admin changes. Grants no graph data access: capture and restore still need graph grants on the source and target.</p>  |
| <code>ACCESS_ADMIN</code> | <code>&quot;accessAdmin&quot;</code> | <p>Manage members, API keys, service accounts and non-privileged role bindings. Read the organization's settings.</p>  |
| <code>GRAPH_ADMIN</code> | <code>&quot;graphAdmin&quot;</code> | <p>Read, write, configure and delete graphs in the binding's graph scope. In <code>allGraphs</code> scope it also creates graphs; on one graph it does not.</p>  |
| <code>GRAPH_CREATOR</code> | <code>&quot;graphCreator&quot;</code> | <p>Create graphs in the organization and receive graphAdmin on each new graph, unless graphAdmin in <code>allGraphs</code> scope already covers it. Grants no access to existing graphs. Valid only in organization scope.</p>  |
| <code>GRAPH_GROUP_ADMIN</code> | <code>&quot;graphGroupAdmin&quot;</code> | <p>Manage graph groups and membership, without granting graph data access.</p>  |
| <code>GRAPH_WRITER</code> | <code>&quot;graphWriter&quot;</code> | <p>Read and write graph data in the binding's graph scope.</p>  |
| <code>GRAPH_READER</code> | <code>&quot;graphReader&quot;</code> | <p>Read graph data in the binding's graph scope.</p>  |
| <code>USAGE_VIEWER</code> | <code>&quot;usageViewer&quot;</code> | <p>View usage, rates, billing line items and the spend cap.</p>  |
| <code>AUDIT_VIEWER</code> | <code>&quot;auditViewer&quot;</code> | <p>Read the organization's audit history and configuration.</p>  |
| <code>AUDIT_ADMIN</code> | <code>&quot;auditAdmin&quot;</code> | <p>Read and change optional audit recording. Management events and authorization denials remain recorded. Only users can hold this role, and only an owner can grant it.</p>  |
| <code>BACKUP_VIEWER</code> | <code>&quot;backupViewer&quot;</code> | <p>Inspect recovery metadata without restoring graph data.</p>  |
| <code>BACKUP_ADMIN</code> | <code>&quot;backupAdmin&quot;</code> | <p>Manage organization backups and schedules; source and target graph grants are also required.</p>  |
| <code>HISTORY_READER</code> | <code>&quot;historyReader&quot;</code> | <p>Read retained history in the binding scope, including retired source graphs.</p>  |
| <code>HISTORY_ADMIN</code> | <code>&quot;historyAdmin&quot;</code> | <p>Read and restore retained history in the binding scope.</p>  |
