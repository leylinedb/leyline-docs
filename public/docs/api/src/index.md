# Leyline

<p>Leyline is a serverless graph database. Create graphs, import data, and
query it with Cypher. Leyline manages storage and capacity; charges follow
your usage.</p>
<p><strong>Organizations.</strong> Graphs and other organization resources are isolated
from resources in other organizations. User profiles and personal settings
belong to the signed-in user.</p>
<p><strong>Authentication.</strong> Send a bearer token: a user session token or an API key
created with <a href="operations/API_CreateServiceAccountApiKey.md">CreateServiceAccountApiKey</a>, as <code>Authorization: Bearer &lt;token&gt;</code>.
Assign access to the service account with <a href="operations/API_PutRoleBinding.md">PutRoleBinding</a>. An API key
authenticates as that account. See <a href="operations/API_ListRoles.md">ListRoles</a> for its eligible roles and
scopes, and the Authorization section of each operation for its requirements.
Operations that manage members, invitations, role bindings, service accounts
and keys require a user with <code>owner</code> or <code>accessAdmin</code>.
Only users can hold <code>owner</code>, <code>accessAdmin</code> and <code>auditAdmin</code>. Sender-signed
webhooks use their own authentication.</p>
<p><strong>API release.</strong> Send the release you were built against in the
<code>Leyline-Version</code> header on every request. A request without it, or naming
a release the service does not serve, is a 400 <code>ValidationException</code>.
The generated SDKs send it for you. Sender-signed webhooks do not carry it.</p>
<p><strong>Errors.</strong> Handle errors by their type and structured fields. Messages are
for people and may change.</p>
<p><strong>Pagination.</strong> Pass each response's <code>nextToken</code> into the next request.
Keep the same filters and continue until the response omits the token.
A short or empty page can still have a next page.</p>
<p><strong>Timestamps and money.</strong> Timestamps use RFC 3339 in UTC. Monetary fields
ending in <code>MicroUsd</code> contain millionths of a US dollar.</p>

Service version: <code>2026&#45;12&#45;15</code>.

## Protocol

Wire protocol: <code>crucibleJson</code>.

Every request names the release it is written for in a header: <code>Leyline&#45;Version&#58; 2026&#45;12&#45;15</code>, the current release. A request without it is refused with HTTP 400, except for a sender-signed operation, which is served at the current release.

## Authentication

- Bearer token (<code>crucible.api#httpBearerAuth</code>): send <code>Authorization: Bearer &lt;token&gt;</code>.

An operation that takes no credential says so on its page.

Callers hold roles, bound at scopes; [Roles](roles.md) lists every role, where it binds and what it grants, and each operation says which roles grant it.

## Service errors

| Error | Code | HTTP status | Fault | Retryable | Description |
|---|---|---|---|---|---|
| [AccessDeniedException](shapes/AccessDeniedException.md) | <code>AccessDeniedException</code> | 403 | client | No | <p>The request has no usable credentials, or the credentials do not permit this operation. Check the bearer token and the caller's role bindings.</p>  |
| [InternalServerException](shapes/InternalServerException.md) | <code>InternalServerException</code> | 500 | server | Yes | <p>Leyline could not complete or confirm the request. A change might already have taken effect.</p> <p>Retry reads after any <code>Retry-After</code> delay. For a change with a <code>clientToken</code>, preserve the original token and inputs. For other changes, check current state and follow the operation's retry guidance. Include <code>requestId</code> when contacting support.</p>  |
| [ThrottlingException](shapes/ThrottlingException.md) | <code>ThrottlingException</code> | 429 | client | Yes (throttling) | <p>The request exceeded a temporary rate or concurrency limit, or service capacity is temporarily unavailable.</p> <p>Follow <code>retryAfterSeconds</code> when present and retry with jittered backoff. For writes, preserve the original <code>clientToken</code> and inputs. <code>quotaCode</code> identifies a limit when available; it can be absent.</p>  |
| [ValidationException](shapes/ValidationException.md) | <code>ValidationException</code> | 400 | client | No | <p>Something about the request itself is wrong, and repeating it unchanged will fail the same way.</p> <p><code>reason</code> says which kind of problem it was, and <code>fieldList</code> names the offending input where one field is to blame. A query that does not parse arrives here too: a syntax error is a problem with the request, not with the graph.</p>  |

An error response names its code in the <code>X-Crucible-Error</code> header and in its JSON body.

## Operations

### Organization

<p>An account that owns graphs, API keys, memberships, role bindings, usage,
and audit history. Resources in different organizations are isolated.</p>
<p>A user can belong to several organizations. An API key belongs to one
organization for its lifetime and can act only within it.
User profile and personal-setting operations are scoped to the user.</p>

| Lifecycle | Operation |
|---|---|
| create | [CreateOrganization](operations/API_CreateOrganization.md) |
| read | [GetOrganization](operations/API_GetOrganization.md) |
| update | [UpdateOrganization](operations/API_UpdateOrganization.md) |
| delete | [DeleteOrganization](operations/API_DeleteOrganization.md) |
| list | [ListOrganizations](operations/API_ListOrganizations.md) |

- [CreateOrganization](operations/API_CreateOrganization.md)
- [GetOrganization](operations/API_GetOrganization.md)
- [UpdateOrganization](operations/API_UpdateOrganization.md)
- [DeleteOrganization](operations/API_DeleteOrganization.md)
- [ListOrganizations](operations/API_ListOrganizations.md)
- [GetExportConnector](operations/API_GetExportConnector.md)
- [GetImportConnector](operations/API_GetImportConnector.md)
- [GetOrganizationMetrics](operations/API_GetOrganizationMetrics.md)
- [GetUsage](operations/API_GetUsage.md)
- [ListActiveExports](operations/API_ListActiveExports.md)
- [ListBusiestGraphs](operations/API_ListBusiestGraphs.md)
- [ListQuotas](operations/API_ListQuotas.md)
- [ListRates](operations/API_ListRates.md)
- [ListUsageDays](operations/API_ListUsageDays.md)
- [ListUsageLineItems](operations/API_ListUsageLineItems.md)
- [TestImportSource](operations/API_TestImportSource.md)

### AuditConfiguration

<p>An organization's audit settings.</p>

| Lifecycle | Operation |
|---|---|
| put | [PutAuditConfiguration](operations/API_PutAuditConfiguration.md) |
| read | [GetAuditConfiguration](operations/API_GetAuditConfiguration.md) |

- [PutAuditConfiguration](operations/API_PutAuditConfiguration.md)
- [GetAuditConfiguration](operations/API_GetAuditConfiguration.md)

### AuditSearch

<p>A bounded asynchronous search of an organization's audit history.</p>

| Lifecycle | Operation |
|---|---|
| create | [StartAuditSearch](operations/API_StartAuditSearch.md) |
| read | [GetAuditSearch](operations/API_GetAuditSearch.md) |

- [StartAuditSearch](operations/API_StartAuditSearch.md)
- [GetAuditSearch](operations/API_GetAuditSearch.md)

### Balance

<p>An organization's prepaid balance and credit limit: what it may still
spend, in millionths of a US dollar.</p>
<p>An organization starts with nothing bought: balance zero, credit limit
zero. Billable work is refused with <code>organization.balance</code> when
<code>availableMicroUsd</code> is at or below zero. Rates play no part in that
decision. A personal organization created at signup is admitted while no
usage has been priced against it in the current month.</p>

| Lifecycle | Operation |
|---|---|
| read | [GetBalance](operations/API_GetBalance.md) |

- [GetBalance](operations/API_GetBalance.md)

### Graph

<p>A graph containing nodes, relationships, and their properties.</p>
<p>Queries, imports, and indexes address one graph. Each write is atomic.
Concurrent writes can commit in either order; acceptance order does
not establish commit order. Wait for each write to succeed before
submitting a dependent write.</p>
<p>Leyline assigns the identifier. You choose a name that is unique within
the organization. Graphs in different organizations can share a name.</p>

| Lifecycle | Operation |
|---|---|
| create | [CreateGraph](operations/API_CreateGraph.md) |
| read | [GetGraph](operations/API_GetGraph.md) |
| update | [UpdateGraph](operations/API_UpdateGraph.md) |
| delete | [DeleteGraph](operations/API_DeleteGraph.md) |
| list | [ListGraphs](operations/API_ListGraphs.md) |

- [CreateGraph](operations/API_CreateGraph.md)
- [GetGraph](operations/API_GetGraph.md)
- [UpdateGraph](operations/API_UpdateGraph.md)
- [DeleteGraph](operations/API_DeleteGraph.md)
- [ListGraphs](operations/API_ListGraphs.md)
- [BatchGetGraph](operations/API_BatchGetGraph.md)
- [EstimateQuery](operations/API_EstimateQuery.md)
- [ExecuteQuery](operations/API_ExecuteQuery.md)
- [GetGraphHistoryPolicy](operations/API_GetGraphHistoryPolicy.md)
- [GetGraphMetrics](operations/API_GetGraphMetrics.md)
- [PutGraphGroupMembership](operations/API_PutGraphGroupMembership.md)
- [PutGraphHistoryPolicy](operations/API_PutGraphHistoryPolicy.md)
- [RevertGraph](operations/API_RevertGraph.md)
- [TestExportDestination](operations/API_TestExportDestination.md)

### ExportJob

<p>A bulk export of a graph's whole contents to a destination you own.</p>
<p>Call <a href="operations/API_CreateExport.md">CreateExport</a> to name the destination, then <a href="operations/API_StartExport.md">StartExport</a> to begin.
Poll <a href="operations/API_GetExport.md">GetExport</a> for progress and failure details. All the files come
from one generation of the graph, and the manifest is written last, so a
manifest in the destination means the export is complete. Exporting does
not change the graph.</p>

| Lifecycle | Operation |
|---|---|
| create | [CreateExport](operations/API_CreateExport.md) |
| read | [GetExport](operations/API_GetExport.md) |
| list | [ListExports](operations/API_ListExports.md) |

- [CreateExport](operations/API_CreateExport.md)
- [GetExport](operations/API_GetExport.md)
- [ListExports](operations/API_ListExports.md)
- [CancelExport](operations/API_CancelExport.md)
- [StartExport](operations/API_StartExport.md)

### ImportJob

<p>A bulk import into an empty graph.</p>
<p>Call <a href="operations/API_CreateImport.md">CreateImport</a> to declare uploaded files or an S3 source.
Upload each file with <a href="operations/API_StartImportFileUpload.md">StartImportFileUpload</a> and <a href="operations/API_CompleteImportFileUpload.md">CompleteImportFileUpload</a>.
Then call <a href="operations/API_StartImport.md">StartImport</a> to begin the import.
Poll <a href="operations/API_GetImport.md">GetImport</a> for progress and failure details.</p>
<p>The target graph must remain empty until the import starts.
Use Cypher writes to add data to a graph that already has contents.</p>

| Lifecycle | Operation |
|---|---|
| create | [CreateImport](operations/API_CreateImport.md) |
| read | [GetImport](operations/API_GetImport.md) |

- [CreateImport](operations/API_CreateImport.md)
- [GetImport](operations/API_GetImport.md)
- [CancelImport](operations/API_CancelImport.md)
- [CompleteImportFileUpload](operations/API_CompleteImportFileUpload.md)
- [StartImport](operations/API_StartImport.md)
- [StartImportFileUpload](operations/API_StartImportFileUpload.md)

### Index

<p>An index that accelerates queries on a graph.</p>
<p>Sorted indexes cover one property or an ordered tuple of properties.
Full-text indexes support token and fuzzy search on a string property.
Indexes can be created or removed after graph creation.</p>
<p>A new index stays <code>creating</code> while it is built. A query can use it once
its build completes, which can be a short time before its status becomes
<code>ready</code>. Rely on it once it is <code>ready</code>: a read that passes its
<code>generation</code> as <code>readView.atLeastGeneration</code> reads a snapshot that
includes it. Poll <a href="operations/API_GetIndex.md">GetIndex</a> to check progress.</p>

| Lifecycle | Operation |
|---|---|
| put | [CreateIndex](operations/API_CreateIndex.md) |
| read | [GetIndex](operations/API_GetIndex.md) |
| delete | [DeleteIndex](operations/API_DeleteIndex.md) |
| list | [ListIndexes](operations/API_ListIndexes.md) |

- [CreateIndex](operations/API_CreateIndex.md)
- [GetIndex](operations/API_GetIndex.md)
- [DeleteIndex](operations/API_DeleteIndex.md)
- [ListIndexes](operations/API_ListIndexes.md)

### QueryJob

<p>A Cypher statement run asynchronously.</p>
<p>Use jobs for read-only queries that need longer than an interactive
request, or for graph algorithms such as PageRank and weakly connected
components. Poll <a href="operations/API_GetQueryJob.md">GetQueryJob</a> for completion, or stop an unfinished job
with <a href="operations/API_CancelQueryJob.md">CancelQueryJob</a>.</p>
<p>A read-only job produces rows retrieved with <a href="operations/API_ListQueryJobResults.md">ListQueryJobResults</a>.
An algorithm can write a node property and return the generation
containing its result. Use that generation with <a href="operations/API_ExecuteQuery.md">ExecuteQuery</a> to read
the property. A conflicting job or import can block submission.</p>

| Lifecycle | Operation |
|---|---|
| create | [CreateQueryJob](operations/API_CreateQueryJob.md) |
| read | [GetQueryJob](operations/API_GetQueryJob.md) |
| list | [ListQueryJobs](operations/API_ListQueryJobs.md) |

- [CreateQueryJob](operations/API_CreateQueryJob.md)
- [GetQueryJob](operations/API_GetQueryJob.md)
- [ListQueryJobs](operations/API_ListQueryJobs.md)
- [CancelQueryJob](operations/API_CancelQueryJob.md)
- [ListQueryJobResults](operations/API_ListQueryJobResults.md)

### Write

<p>An accepted graph write. Poll <a href="operations/API_GetWrite.md">GetWrite</a> until it is <code>succeeded</code> or
<code>rejected</code>. Reading status requires graph write access.</p>
<p>Completed outcomes remain available for at least eight hours while the
graph exists. Revert outcomes remain available for 30 days after
completion. Deleting the graph deletes its write outcomes.</p>

| Lifecycle | Operation |
|---|---|
| read | [GetWrite](operations/API_GetWrite.md) |

- [GetWrite](operations/API_GetWrite.md)

### GraphBackup

<p>A backup of one committed graph state.</p>
<p>Use it for recovery only when its status is <code>available</code> and it has not
expired. Expiration takes effect at <code>expiresAt</code> even if cleanup finishes
later. A backup survives deletion of its source graph.</p>
<p>A deleted, expired or failed backup stays readable and listed with its
final status for a period after it ends. Then <a href="operations/API_GetGraphBackup.md">GetGraphBackup</a> answers
<code>ResourceNotFoundException</code> and listings omit it. A deleted or expired
backup holds no retained-backup bytes.</p>

| Lifecycle | Operation |
|---|---|
| create | [CreateGraphBackup](operations/API_CreateGraphBackup.md) |
| read | [GetGraphBackup](operations/API_GetGraphBackup.md) |
| update | [UpdateGraphBackup](operations/API_UpdateGraphBackup.md) |
| delete | [DeleteGraphBackup](operations/API_DeleteGraphBackup.md) |
| list | [ListGraphBackups](operations/API_ListGraphBackups.md) |

- [CreateGraphBackup](operations/API_CreateGraphBackup.md)
- [GetGraphBackup](operations/API_GetGraphBackup.md)
- [UpdateGraphBackup](operations/API_UpdateGraphBackup.md)
- [DeleteGraphBackup](operations/API_DeleteGraphBackup.md)
- [ListGraphBackups](operations/API_ListGraphBackups.md)

### GraphBackupSchedule

<p>A schedule that creates backups of one graph.</p>
<p>Configuration changes affect future backups. Existing backups keep their
own expiration. Deleting the source graph disables the schedule.</p>
<p>Each schedule runs at a fixed offset within its interval, derived from its
identity; the offset cannot be set. An enabled schedule first runs at its
next slot after it is created or enabled, not immediately, and a change of
frequency moves the next slot. A deleted schedule stays readable and listed
with status <code>deleted</code> for a period, then Get answers
<code>ResourceNotFoundException</code> and listings omit it. A deleted schedule holds
no schedule count.</p>

| Lifecycle | Operation |
|---|---|
| create | [CreateGraphBackupSchedule](operations/API_CreateGraphBackupSchedule.md) |
| read | [GetGraphBackupSchedule](operations/API_GetGraphBackupSchedule.md) |
| update | [UpdateGraphBackupSchedule](operations/API_UpdateGraphBackupSchedule.md) |
| delete | [DeleteGraphBackupSchedule](operations/API_DeleteGraphBackupSchedule.md) |
| list | [ListGraphBackupSchedules](operations/API_ListGraphBackupSchedules.md) |

- [CreateGraphBackupSchedule](operations/API_CreateGraphBackupSchedule.md)
- [GetGraphBackupSchedule](operations/API_GetGraphBackupSchedule.md)
- [UpdateGraphBackupSchedule](operations/API_UpdateGraphBackupSchedule.md)
- [DeleteGraphBackupSchedule](operations/API_DeleteGraphBackupSchedule.md)
- [ListGraphBackupSchedules](operations/API_ListGraphBackupSchedules.md)

### GraphGroup

<p>A collection of graphs in one organization, across any home regions.
Membership grants no graph access. Only empty groups may be deleted.</p>

| Lifecycle | Operation |
|---|---|
| create | [CreateGraphGroup](operations/API_CreateGraphGroup.md) |
| read | [GetGraphGroup](operations/API_GetGraphGroup.md) |
| update | [UpdateGraphGroup](operations/API_UpdateGraphGroup.md) |
| delete | [DeleteGraphGroup](operations/API_DeleteGraphGroup.md) |
| list | [ListGraphGroups](operations/API_ListGraphGroups.md) |

- [CreateGraphGroup](operations/API_CreateGraphGroup.md)
- [GetGraphGroup](operations/API_GetGraphGroup.md)
- [UpdateGraphGroup](operations/API_UpdateGraphGroup.md)
- [DeleteGraphGroup](operations/API_DeleteGraphGroup.md)
- [ListGraphGroups](operations/API_ListGraphGroups.md)

### GraphHistory

<p>Retained history belongs to the organization and survives source graph deletion.
Access is evaluated against current history grants on every request.</p>

| Lifecycle | Operation |
|---|---|
| read | [GetGraphHistory](operations/API_GetGraphHistory.md) |
| delete | [DeleteGraphHistory](operations/API_DeleteGraphHistory.md) |
| list | [ListGraphHistories](operations/API_ListGraphHistories.md) |

- [GetGraphHistory](operations/API_GetGraphHistory.md)
- [DeleteGraphHistory](operations/API_DeleteGraphHistory.md)
- [ListGraphHistories](operations/API_ListGraphHistories.md)
- [ListGraphHistoryIntervals](operations/API_ListGraphHistoryIntervals.md)

### GraphRestoreJob

<p>Restore an available backup, or a retained history state, into a new graph
in the same organization. The target name is reserved while work runs. The
graph becomes visible atomically with succeeded. An admitted restore
survives later backup expiration or deletion and history retention lapse.</p>
<p>A finished job stays readable and listed with its final status for a period
after it ends. Then <a href="operations/API_GetGraphRestoreJob.md">GetGraphRestoreJob</a> answers
<code>ResourceNotFoundException</code> and listings omit it.</p>

| Lifecycle | Operation |
|---|---|
| create | [CreateGraphRestoreJob](operations/API_CreateGraphRestoreJob.md) |
| read | [GetGraphRestoreJob](operations/API_GetGraphRestoreJob.md) |
| list | [ListGraphRestoreJobs](operations/API_ListGraphRestoreJobs.md) |

- [CreateGraphRestoreJob](operations/API_CreateGraphRestoreJob.md)
- [GetGraphRestoreJob](operations/API_GetGraphRestoreJob.md)
- [ListGraphRestoreJobs](operations/API_ListGraphRestoreJobs.md)

### Invitation

<p>An invitation for one verified email address to join an organization.</p>
<p>Creating an invitation does not create a user or membership. The invited
person signs in, verifies the same email address, and explicitly accepts.</p>

| Lifecycle | Operation |
|---|---|
| create | [CreateInvitation](operations/API_CreateInvitation.md) |
| delete | [DeleteInvitation](operations/API_DeleteInvitation.md) |
| list | [ListInvitations](operations/API_ListInvitations.md) |

- [CreateInvitation](operations/API_CreateInvitation.md)
- [DeleteInvitation](operations/API_DeleteInvitation.md)
- [ListInvitations](operations/API_ListInvitations.md)

### Member

<p>A person's membership of one organization.</p>
<p>Membership is what lets someone sign in and see an organization at all.
What they may then do inside it is decided separately, by the role bindings held
against their user id.</p>

| Lifecycle | Operation |
|---|---|
| put | [PutMember](operations/API_PutMember.md) |
| read | [GetMember](operations/API_GetMember.md) |
| delete | [DeleteMember](operations/API_DeleteMember.md) |
| list | [ListMembers](operations/API_ListMembers.md) |

- [PutMember](operations/API_PutMember.md)
- [GetMember](operations/API_GetMember.md)
- [DeleteMember](operations/API_DeleteMember.md)
- [ListMembers](operations/API_ListMembers.md)

### PrincipalPolicy

<p>Admission rules for service-account credentials in an organization.</p>

| Lifecycle | Operation |
|---|---|
| put | [PutPrincipalPolicy](operations/API_PutPrincipalPolicy.md) |
| read | [GetPrincipalPolicy](operations/API_GetPrincipalPolicy.md) |
| delete | [DeletePrincipalPolicy](operations/API_DeletePrincipalPolicy.md) |

- [PutPrincipalPolicy](operations/API_PutPrincipalPolicy.md)
- [GetPrincipalPolicy](operations/API_GetPrincipalPolicy.md)
- [DeletePrincipalPolicy](operations/API_DeletePrincipalPolicy.md)

### RoleBinding

<p>A fixed set of product capabilities assigned to one user or service account. Historical records can name a retired API key.</p>
<p>Leyline deliberately exposes roles rather than individual permissions or
a customer policy language. Roles add up and there is no explicit deny.
Only an owner can add or remove <code>owner</code>, <code>accessAdmin</code> and <code>auditAdmin</code>.
Only users can hold these roles.</p>

| Lifecycle | Operation |
|---|---|
| put | [PutRoleBinding](operations/API_PutRoleBinding.md) |
| delete | [DeleteRoleBinding](operations/API_DeleteRoleBinding.md) |
| list | [ListRoleBindings](operations/API_ListRoleBindings.md) |

- [PutRoleBinding](operations/API_PutRoleBinding.md)
- [DeleteRoleBinding](operations/API_DeleteRoleBinding.md)
- [ListRoleBindings](operations/API_ListRoleBindings.md)
- [ListRoles](operations/API_ListRoles.md)

### ServiceAccount

<p>An organization-owned workload identity. Creating an account gives it no access.
Bind roles to it with <a href="operations/API_PutRoleBinding.md">PutRoleBinding</a>. It can hold any role whose
<code>principalTypes</code> in <a href="operations/API_ListRoles.md">ListRoles</a> include <code>serviceAccount</code>. An API key
authenticates as the account and uses its roles within their bound scopes.
Only users hold <code>owner</code>, <code>accessAdmin</code> and <code>auditAdmin</code>, so API keys cannot
manage members, invitations, role bindings, service accounts or keys.</p>

| Lifecycle | Operation |
|---|---|
| create | [CreateServiceAccount](operations/API_CreateServiceAccount.md) |
| read | [GetServiceAccount](operations/API_GetServiceAccount.md) |
| update | [UpdateServiceAccount](operations/API_UpdateServiceAccount.md) |
| delete | [DeleteServiceAccount](operations/API_DeleteServiceAccount.md) |
| list | [ListServiceAccounts](operations/API_ListServiceAccounts.md) |

- [CreateServiceAccount](operations/API_CreateServiceAccount.md)
- [GetServiceAccount](operations/API_GetServiceAccount.md)
- [UpdateServiceAccount](operations/API_UpdateServiceAccount.md)
- [DeleteServiceAccount](operations/API_DeleteServiceAccount.md)
- [ListServiceAccounts](operations/API_ListServiceAccounts.md)

### ServiceAccountApiKey

<p>A credential belonging permanently to one service account. Its permissions
come from that account's role bindings. The secret is returned only when
the credential is created; reads never return it.</p>

| Lifecycle | Operation |
|---|---|
| create | [CreateServiceAccountApiKey](operations/API_CreateServiceAccountApiKey.md) |
| read | [GetServiceAccountApiKey](operations/API_GetServiceAccountApiKey.md) |
| delete | [DeleteServiceAccountApiKey](operations/API_DeleteServiceAccountApiKey.md) |
| list | [ListServiceAccountApiKeys](operations/API_ListServiceAccountApiKeys.md) |

- [CreateServiceAccountApiKey](operations/API_CreateServiceAccountApiKey.md)
- [GetServiceAccountApiKey](operations/API_GetServiceAccountApiKey.md)
- [DeleteServiceAccountApiKey](operations/API_DeleteServiceAccountApiKey.md)
- [ListServiceAccountApiKeys](operations/API_ListServiceAccountApiKeys.md)
- [DeleteServiceAccountApiKeyExpiration](operations/API_DeleteServiceAccountApiKeyExpiration.md)
- [PutServiceAccountApiKeyExpiration](operations/API_PutServiceAccountApiKeyExpiration.md)

### SpendCap

<p>An organization's monthly spend cap: one organization-wide limit. It is
approximate: it is judged after usage is recorded, so spending can pass it
before work is refused.</p>

| Lifecycle | Operation |
|---|---|
| put | [PutSpendCap](operations/API_PutSpendCap.md) |
| read | [GetSpendCap](operations/API_GetSpendCap.md) |
| delete | [DeleteSpendCap](operations/API_DeleteSpendCap.md) |

- [PutSpendCap](operations/API_PutSpendCap.md)
- [GetSpendCap](operations/API_GetSpendCap.md)
- [DeleteSpendCap](operations/API_DeleteSpendCap.md)

### Service operations

- [ListRegions](operations/API_ListRegions.md)
