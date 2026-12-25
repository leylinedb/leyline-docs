# QuotaCode

<p>The limit identified by <a href="../shapes/ThrottlingException.md">ThrottlingException</a> or
<a href="../shapes/ServiceQuotaExceededException.md">ServiceQuotaExceededException</a>.</p>
<p>Names identify the scope and limit, such as <code>organization.requestRate</code>
or <code>graph.indexes</code>. Request-rate and concurrency limits can clear with
time; persistent resource and spending limits need a change to capacity,
configuration, or balance.</p>
<p>This enum is open: new values can be added, so keep a value you do not know.
Handle a code you do not know using the error type and retry guidance.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>GRAPH_SYNC_WRITE_REQUEST_RATE</code> | <code>&quot;graph.syncWriteRequestRate&quot;</code> | <p>Synchronous write attempts on one graph, shared across the home region.</p>  |
| <code>ORGANIZATION_REQUEST_RATE</code> | <code>&quot;organization.requestRate&quot;</code> | <p>All requests charged to one organization.</p>  |
| <code>API_KEY_REQUEST_RATE</code> | <code>&quot;apiKey.requestRate&quot;</code> | <p>All requests made with one API key, when the key has a limit of its own.</p>  |
| <code>SERVICE_ACCOUNT_REQUEST_RATE</code> | <code>&quot;serviceAccount.requestRate&quot;</code> | <p>Requests shared by all credentials of one service account.</p>  |
| <code>USER_REQUEST_RATE</code> | <code>&quot;user.requestRate&quot;</code> | <p>All requests made by one signed-in user.</p>  |
| <code>ORGANIZATION_CONTROL_READ_REQUEST_RATE</code> | <code>&quot;organization.controlReadRequestRate&quot;</code> | <p>An organization's control-plane reads.</p>  |
| <code>ORGANIZATION_CONTROL_WRITE_REQUEST_RATE</code> | <code>&quot;organization.controlWriteRequestRate&quot;</code> | <p>An organization's control-plane changes.</p>  |
| <code>ORGANIZATION_DATA_PLANE_REQUEST_RATE</code> | <code>&quot;organization.dataPlaneRequestRate&quot;</code> | <p>An organization's queries and result pages.</p>  |
| <code>ORGANIZATION_ASYNC_JOB_REQUEST_RATE</code> | <code>&quot;organization.asyncJobRequestRate&quot;</code> | <p>An organization's requests that start background work.</p>  |
| <code>ORGANIZATION_CREATE_INVITATION_REQUEST_RATE</code> | <code>&quot;organization.createInvitationRequestRate&quot;</code> | <p>An organization's <code>CreateInvitation</code> requests.</p>  |
| <code>ORGANIZATION_START_AUDIT_SEARCH_REQUEST_RATE</code> | <code>&quot;organization.startAuditSearchRequestRate&quot;</code> | <p>An organization's <code>StartAuditSearch</code> requests.</p>  |
| <code>ORGANIZATION_TEST_IMPORT_SOURCE_REQUEST_RATE</code> | <code>&quot;organization.testImportSourceRequestRate&quot;</code> | <p>An organization's <code>TestImportSource</code> requests.</p>  |
| <code>ORGANIZATION_GET_GRAPH_METRICS_REQUEST_RATE</code> | <code>&quot;organization.getGraphMetricsRequestRate&quot;</code> | <p>An organization's <code>GetGraphMetrics</code> requests.</p>  |
| <code>ORGANIZATION_GET_ORGANIZATION_METRICS_REQUEST_RATE</code> | <code>&quot;organization.getOrganizationMetricsRequestRate&quot;</code> | <p>An organization's <code>GetOrganizationMetrics</code> requests.</p>  |
| <code>ORGANIZATION_LIST_BUSIEST_GRAPHS_REQUEST_RATE</code> | <code>&quot;organization.listBusiestGraphsRequestRate&quot;</code> | <p>An organization's <code>ListBusiestGraphs</code> requests.</p>  |
| <code>USER_CREATE_ORGANIZATION_REQUEST_RATE</code> | <code>&quot;user.createOrganizationRequestRate&quot;</code> | <p>One user's <code>CreateOrganization</code> requests.</p>  |
| <code>GRAPH_CONCURRENT_HISTORY_READS</code> | <code>&quot;graph.concurrentHistoryReads&quot;</code> | <p>Reads of one graph's history being admitted at the same time.</p>  |
| <code>ORGANIZATION_CONCURRENT_ANALYTICAL_QUERIES</code> | <code>&quot;organization.concurrentAnalyticalQueries&quot;</code> | <p>An organization's analytical queries running at the same time.</p>  |
| <code>ORGANIZATION_CONCURRENT_QUERIES</code> | <code>&quot;organization.concurrentQueries&quot;</code> | <p>An organization's queries and result pages running at the same time in one home, as the average over the last few seconds: retry when some of them have finished.</p>  |
| <code>REGION_INTERACTIVE_QUERY_CAPACITY</code> | <code>&quot;region.interactiveQueryCapacity&quot;</code> | <p>Interactive query capacity in the region serving the request, shared by every organization there.</p>  |
| <code>REGION_CONTROL_READ_REQUEST_RATE</code> | <code>&quot;region.controlReadRequestRate&quot;</code> | <p>Control-plane reads in the region serving the request, shared by every organization there.</p>  |
| <code>REGION_CONTROL_WRITE_REQUEST_RATE</code> | <code>&quot;region.controlWriteRequestRate&quot;</code> | <p>Control-plane changes in the region serving the request, shared by every organization there.</p>  |
| <code>REGION_DATA_PLANE_REQUEST_RATE</code> | <code>&quot;region.dataPlaneRequestRate&quot;</code> | <p>Queries and result pages in the region serving the request, shared by every organization there.</p>  |
| <code>REGION_ASYNC_JOB_REQUEST_RATE</code> | <code>&quot;region.asyncJobRequestRate&quot;</code> | <p>Requests that start background work in the region serving the request, shared by every organization there.</p>  |
| <code>ORGANIZATION_BACKUP_REQUESTS</code> | <code>&quot;organization.backupRequests&quot;</code> | <p>An organization's backup, backup schedule and restore requests running at the same time.</p>  |
| <code>ORGANIZATION_GRAPHS</code> | <code>&quot;organization.graphs&quot;</code> | <p>Graphs in one organization, across every home region. Reserved and retiring graphs, and a restore's reserved target, count until their lifecycle completes.</p>  |
| <code>USER_ORGANIZATIONS</code> | <code>&quot;user.organizations&quot;</code> | <p>Organizations one user holds. Deleting an organization frees its slot; invited memberships do not count.</p>  |
| <code>ORGANIZATION_MONTHLY_SPEND_CAP</code> | <code>&quot;organization.monthlySpendCap&quot;</code> | <p>The most this organization spends in one calendar month (UTC), as configured in the Leyline Console (read with <a href="../operations/API_GetSpendCap.md">GetSpendCap</a>).</p>  |
| <code>ORGANIZATION_BALANCE</code> | <code>&quot;organization.balance&quot;</code> | <p>The organization's prepaid balance plus its credit limit, less what active work has reserved.</p>  |
| <code>ORGANIZATION_GRAPH_GROUPS</code> | <code>&quot;organization.graphGroups&quot;</code> | <p>Graph groups in one organization.</p>  |
| <code>ORGANIZATION_GRAPH_BACKUP_SCHEDULES</code> | <code>&quot;organization.graphBackupSchedules&quot;</code> | <p>Backup schedules in one organization.</p>  |
| <code>ORGANIZATION_API_KEYS</code> | <code>&quot;organization.apiKeys&quot;</code> | <p>API keys in one organization that have not been deleted. An expired key counts until it is deleted.</p>  |
| <code>SERVICE_ACCOUNT_API_KEYS</code> | <code>&quot;serviceAccount.apiKeys&quot;</code> | <p>Undeleted API keys on one service account, including expired keys.</p>  |
| <code>ORGANIZATION_SERVICE_ACCOUNTS</code> | <code>&quot;organization.serviceAccounts&quot;</code> | <p>Service accounts in one organization.</p>  |
| <code>GRAPH_INDEXES</code> | <code>&quot;graph.indexes&quot;</code> | <p>Indexes declared on one graph, of every type.</p>  |
| <code>ORGANIZATION_DAILY_INVITATIONS</code> | <code>&quot;organization.dailyInvitations&quot;</code> | <p>Invitations one organization may create in one UTC day. A revoked invitation does not give its slot back.</p>  |
| <code>USER_DAILY_INVITATIONS</code> | <code>&quot;user.dailyInvitations&quot;</code> | <p>Invitation admissions per user per UTC day across all organizations.</p>  |
| <code>USER_INITIAL_DAILY_INVITATIONS</code> | <code>&quot;user.initialDailyInvitations&quot;</code> | <p>Lower daily invitation admission limit for new or unverified users.</p>  |
| <code>RECIPIENT_INVITATION_COOLDOWN</code> | <code>&quot;recipient.invitationCooldown&quot;</code> | <p>One invitation admission per recipient mailbox per hour platform-wide.</p>  |
| <code>ORGANIZATION_ACTIVE_IMPORTS</code> | <code>&quot;organization.activeImports&quot;</code> | <p>Imports running in one organization and home region. A new start above this limit returns <a href="../shapes/ServiceQuotaExceededException.md">ServiceQuotaExceededException</a> with no <code>Retry-After</code>: an import can run for hours. Start again after another import finishes, fails, or is cancelled.</p>  |
| <code>ORGANIZATION_ACTIVE_EXPORTS</code> | <code>&quot;organization.activeExports&quot;</code> | <p>Exports running in one organization and home region. A new start above this limit returns <a href="../shapes/ServiceQuotaExceededException.md">ServiceQuotaExceededException</a> with no <code>Retry-After</code>: an export can run for hours. Start again after another export finishes, fails, or is cancelled.</p>  |
| <code>ORGANIZATION_ACTIVE_QUERY_JOBS</code> | <code>&quot;organization.activeQueryJobs&quot;</code> | <p>Query jobs, history query jobs and algorithm jobs queued or running in one organization and home region. A new job above this limit returns <a href="../shapes/ServiceQuotaExceededException.md">ServiceQuotaExceededException</a> with no <code>Retry-After</code>: a job can run for hours. Submit it again after another job succeeds or fails.</p>  |
| <code>ORGANIZATION_ACTIVE_INDEX_BUILDS</code> | <code>&quot;organization.activeIndexBuilds&quot;</code> | <p>Indexes being built at once in one organization and home region, across all its graphs. A new build above this limit returns <a href="../shapes/ServiceQuotaExceededException.md">ServiceQuotaExceededException</a> with no <code>Retry-After</code>: a build can run for hours. Declare the index again after another is ready or has failed.</p>  |
| <code>ORGANIZATION_ACTIVE_BACKUPS</code> | <code>&quot;organization.activeBackups&quot;</code> | <p>Backups being captured at once in one organization and home region, scheduled ones included. A new backup above this limit returns <a href="../shapes/ServiceQuotaExceededException.md">ServiceQuotaExceededException</a> with no <code>Retry-After</code>. Create it again after another has finished.</p>  |
| <code>ORGANIZATION_ACTIVE_RESTORES</code> | <code>&quot;organization.activeRestores&quot;</code> | <p>Restores running at once in one organization and home region, a failed one included until it has cleaned up. A new restore above this limit returns <a href="../shapes/ServiceQuotaExceededException.md">ServiceQuotaExceededException</a> with no <code>Retry-After</code>. Create it again after another has finished.</p>  |
| <code>ORGANIZATION_ACTIVE_AUDIT_SEARCHES</code> | <code>&quot;organization.activeAuditSearches&quot;</code> | <p>Audit searches under way at once in one organization and home region. A new search above this limit returns <a href="../shapes/ServiceQuotaExceededException.md">ServiceQuotaExceededException</a> with no <code>Retry-After</code>. Read a running one until it has ended, then start it again.</p>  |
| <code>ORGANIZATION_BACKUP_COPY_REGIONS</code> | <code>&quot;organization.backupCopyRegions&quot;</code> | <p>Extra regions one backup or one backup schedule may copy to. Raised by an operator, not by waiting: a request that names more is refused whole, and naming fewer is accepted.</p>  |
| <code>ORGANIZATION_DISTINCT_BACKUP_COPY_REGIONS</code> | <code>&quot;organization.distinctBackupCopyRegions&quot;</code> | <p>Distinct regions an organization's schedules and retained backups copy to. A request that names a region the organization does not already copy to is refused once the organization is at the limit; the region frees when the last schedule and backup copying to it are deleted or expire.</p>  |
| <code>ORGANIZATION_RETAINED_BACKUP_BYTES</code> | <code>&quot;organization.retainedBackupBytes&quot;</code> | <p>Bytes an organization's retained backups hold, each copy region counted again. A backup that would take the organization past the limit is refused (a scheduled backup is skipped and the schedule reports <code>quotaExceeded</code>); it frees as backups expire or are deleted.</p>  |
