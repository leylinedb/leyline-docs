# AuthorizationAction

<p>An action reported by audit events and capability discovery.
Use role bindings to grant access; actions cannot be granted individually.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>SETTINGS_READ</code> | <code>&quot;settings:read&quot;</code> | <p>Read shared organization settings.</p>  |
| <code>SETTINGS_MANAGE</code> | <code>&quot;settings:manage&quot;</code> | <p>Change shared organization settings.</p>  |
| <code>ORGANIZATION_READ</code> | <code>&quot;organization:read&quot;</code> | <p>Read organization metadata.</p>  |
| <code>ORGANIZATION_UPDATE</code> | <code>&quot;organization:update&quot;</code> | <p>Change organization metadata or its home region.</p>  |
| <code>ORGANIZATION_DELETE</code> | <code>&quot;organization:delete&quot;</code> | <p>Delete the organization.</p>  |
| <code>MEMBER_READ</code> | <code>&quot;member:read&quot;</code> | <p>Read memberships and invitations.</p>  |
| <code>MEMBER_MANAGE</code> | <code>&quot;member:manage&quot;</code> | <p>Invite, change, or remove members.</p>  |
| <code>API_KEY_READ</code> | <code>&quot;apiKey:read&quot;</code> | <p>Read API key metadata and policy.</p>  |
| <code>API_KEY_MANAGE</code> | <code>&quot;apiKey:manage&quot;</code> | <p>Create, expire, or revoke API keys.</p>  |
| <code>SERVICE_ACCOUNT_READ</code> | <code>&quot;serviceAccount:read&quot;</code> | <p>List and read service accounts.</p>  |
| <code>SERVICE_ACCOUNT_MANAGE</code> | <code>&quot;serviceAccount:manage&quot;</code> | <p>Create and manage service accounts.</p>  |
| <code>ROLE_BINDING_READ</code> | <code>&quot;roleBinding:read&quot;</code> | <p>Read role bindings and graph access.</p>  |
| <code>ROLE_BINDING_MANAGE</code> | <code>&quot;roleBinding:manage&quot;</code> | <p>Assign or remove roles.</p>  |
| <code>GRAPH_GROUP_READ</code> | <code>&quot;graphGroup:read&quot;</code> | <p>Read graph groups and their retention policies.</p>  |
| <code>GRAPH_GROUP_MANAGE</code> | <code>&quot;graphGroup:manage&quot;</code> | <p>Manage graph groups, membership, and group policies.</p>  |
| <code>GRAPH_READ</code> | <code>&quot;graph:read&quot;</code> | <p>Read graph data and metadata.</p>  |
| <code>GRAPH_CREATE</code> | <code>&quot;graph:create&quot;</code> | <p>Create graphs in the organization.</p>  |
| <code>GRAPH_WRITE</code> | <code>&quot;graph:write&quot;</code> | <p>Change graph data and inspect write outcomes.</p>  |
| <code>GRAPH_MANAGE</code> | <code>&quot;graph:manage&quot;</code> | <p>Configure or delete graphs and their indexes.</p>  |
| <code>GRAPH_EXPORT</code> | <code>&quot;graph:export&quot;</code> | <p>Export a graph's contents to a destination you own.</p>  |
| <code>USAGE_READ</code> | <code>&quot;usage:read&quot;</code> | <p>Read usage, rates, balance, spend caps, and traffic metrics.</p>  |
| <code>BILLING_MANAGE</code> | <code>&quot;billing:manage&quot;</code> | <p>Manage credit purchases and spend caps.</p>  |
| <code>AUDIT_READ</code> | <code>&quot;audit:read&quot;</code> | <p>Read audit history and configuration.</p>  |
| <code>AUDIT_MANAGE</code> | <code>&quot;audit:manage&quot;</code> | <p>Change optional audit recording.</p>  |
| <code>BACKUP_READ</code> | <code>&quot;backup:read&quot;</code> | <p>Read backup metadata.</p>  |
| <code>BACKUP_CREATE</code> | <code>&quot;backup:create&quot;</code> | <p>Create graph backups; source graph access is also required.</p>  |
| <code>BACKUP_UPDATE</code> | <code>&quot;backup:update&quot;</code> | <p>Change backup expiration.</p>  |
| <code>BACKUP_DELETE</code> | <code>&quot;backup:delete&quot;</code> | <p>Delete backups.</p>  |
| <code>BACKUP_RESTORE</code> | <code>&quot;backup:restore&quot;</code> | <p>Restore backups; target graph creation access is also required.</p>  |
| <code>BACKUP_SCHEDULE_READ</code> | <code>&quot;backupSchedule:read&quot;</code> | <p>Read backup schedules.</p>  |
| <code>BACKUP_SCHEDULE_MANAGE</code> | <code>&quot;backupSchedule:manage&quot;</code> | <p>Create, update, or delete backup schedules.</p>  |
| <code>HISTORY_READ</code> | <code>&quot;history:read&quot;</code> | <p>Read retained history and query its states.</p>  |
| <code>HISTORY_RESTORE</code> | <code>&quot;history:restore&quot;</code> | <p>Restore retained history or expire a retired history early.</p>  |
