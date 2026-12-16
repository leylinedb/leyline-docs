# Roles

What a role binding names: a role and an instance of one of its scopes. A binding covers the scope's resource and everything beneath it, including what is created later.

## Scopes

| Scope | On | Description |
|---|---|---|
| <code>organization</code> | one <code>Organization</code> | <p>The organization itself: membership, keys, usage, audit and ownership.</p> |
| <code>allGraphs</code> | every <code>Graph</code> under one parent | <p>Every graph in the organization, including graphs created later.</p> |
| <code>graph</code> | one <code>Graph</code> | <p>One named graph.</p> |
| <code>allHistories</code> | every <code>GraphHistory</code> under one parent | <p>Every retained history in the organization, including future histories.</p> |
| <code>history</code> | one <code>GraphHistory</code> | <p>One retained history incarnation. Independent of source graph grants.</p> |

## Roles

### `owner`

<p>Every organization-scoped action, including owner and access-admin changes, backups and schedules, and reading and restoring retained histories. Grants no graph data access.</p>

- Scopes: <code>organization</code>.
- Held by: <code>user</code>.
- Assigned by: holders of <code>owner</code> only.

Allows (each entry describes one authorization clause; other clauses and assignment restrictions still apply):

#### AuditConfiguration

- [GetAuditConfiguration](operations/API_GetAuditConfiguration.md) at <code>organization</code>.
- [PutAuditConfiguration](operations/API_PutAuditConfiguration.md) at <code>organization</code>.

#### AuditSearch

- [GetAuditSearch](operations/API_GetAuditSearch.md) at <code>organization</code>.
- [StartAuditSearch](operations/API_StartAuditSearch.md) at <code>organization</code>.

#### Balance

- [GetBalance](operations/API_GetBalance.md) at <code>organization</code>.

#### Graph

- [CreateGraph](operations/API_CreateGraph.md) at <code>organization</code>; when a condition on the input holds.
- [PutGraphGroupMembership](operations/API_PutGraphGroupMembership.md) at <code>organization</code>.

#### GraphBackup

- [CreateGraphBackup](operations/API_CreateGraphBackup.md) at <code>organization</code>.
- [DeleteGraphBackup](operations/API_DeleteGraphBackup.md) at <code>organization</code>.
- [GetGraphBackup](operations/API_GetGraphBackup.md) at <code>organization</code>.
- [ListGraphBackups](operations/API_ListGraphBackups.md) at <code>organization</code>.
- [UpdateGraphBackup](operations/API_UpdateGraphBackup.md) at <code>organization</code>.

#### GraphBackupSchedule

- [CreateGraphBackupSchedule](operations/API_CreateGraphBackupSchedule.md) at <code>organization</code>.
- [CreateGraphBackupSchedule](operations/API_CreateGraphBackupSchedule.md) at <code>organization</code>.
- [DeleteGraphBackupSchedule](operations/API_DeleteGraphBackupSchedule.md) at <code>organization</code>.
- [GetGraphBackupSchedule](operations/API_GetGraphBackupSchedule.md) at <code>organization</code>.
- [ListGraphBackupSchedules](operations/API_ListGraphBackupSchedules.md) at <code>organization</code>.
- [UpdateGraphBackupSchedule](operations/API_UpdateGraphBackupSchedule.md) at <code>organization</code>.

#### GraphGroup

- [CreateGraphGroup](operations/API_CreateGraphGroup.md) at <code>organization</code>.
- [DeleteGraphGroup](operations/API_DeleteGraphGroup.md) at <code>organization</code>.
- [GetGraphGroup](operations/API_GetGraphGroup.md) at <code>organization</code>.
- [ListGraphGroups](operations/API_ListGraphGroups.md) at <code>organization</code>.
- [UpdateGraphGroup](operations/API_UpdateGraphGroup.md) at <code>organization</code>.

#### GraphHistory

- [DeleteGraphHistory](operations/API_DeleteGraphHistory.md) at <code>organization</code>.
- [GetGraphHistory](operations/API_GetGraphHistory.md) at <code>organization</code>.
- [ListGraphHistoryIntervals](operations/API_ListGraphHistoryIntervals.md) at <code>organization</code>.

#### GraphRestoreJob

- [CreateGraphRestoreJob](operations/API_CreateGraphRestoreJob.md) at <code>organization</code>; when a condition on the input holds.
- [CreateGraphRestoreJob](operations/API_CreateGraphRestoreJob.md) at <code>organization</code>; when a condition on the input holds.

#### Invitation

- [CreateInvitation](operations/API_CreateInvitation.md) at <code>organization</code>; granting or revoking <code>accessAdmin</code> requires holders of <code>owner</code> at a scope covering the binding; granting or revoking <code>auditAdmin</code> requires holders of <code>owner</code> at a scope covering the binding; granting or revoking <code>owner</code> requires holders of <code>owner</code> at a scope covering the binding.
- [CreateInvitation](operations/API_CreateInvitation.md) at <code>organization</code>; granting or revoking <code>accessAdmin</code> requires holders of <code>owner</code> at a scope covering the binding; granting or revoking <code>auditAdmin</code> requires holders of <code>owner</code> at a scope covering the binding; granting or revoking <code>owner</code> requires holders of <code>owner</code> at a scope covering the binding.
- [DeleteInvitation](operations/API_DeleteInvitation.md) at <code>organization</code>; granting or revoking <code>accessAdmin</code> requires holders of <code>owner</code> at a scope covering the binding; granting or revoking <code>auditAdmin</code> requires holders of <code>owner</code> at a scope covering the binding; granting or revoking <code>owner</code> requires holders of <code>owner</code> at a scope covering the binding.
- [ListInvitations](operations/API_ListInvitations.md) at <code>organization</code>.

#### Member

- [DeleteMember](operations/API_DeleteMember.md) at <code>organization</code>; checked by the service; granting or revoking <code>accessAdmin</code> requires holders of <code>owner</code> at a scope covering the binding; granting or revoking <code>auditAdmin</code> requires holders of <code>owner</code> at a scope covering the binding; granting or revoking <code>owner</code> requires holders of <code>owner</code> at a scope covering the binding.
- [GetMember](operations/API_GetMember.md) at <code>organization</code>.
- [ListMembers](operations/API_ListMembers.md) at <code>organization</code>.
- [PutMember](operations/API_PutMember.md) at <code>organization</code>; granting or revoking <code>accessAdmin</code> requires holders of <code>owner</code> at a scope covering the binding; granting or revoking <code>auditAdmin</code> requires holders of <code>owner</code> at a scope covering the binding; granting or revoking <code>owner</code> requires holders of <code>owner</code> at a scope covering the binding.

#### Organization

- [DeleteOrganization](operations/API_DeleteOrganization.md) at <code>organization</code>; checked by the service.
- [GetOrganization](operations/API_GetOrganization.md) at <code>organization</code>.
- [GetOrganizationMetrics](operations/API_GetOrganizationMetrics.md) at <code>organization</code>.
- [GetUsage](operations/API_GetUsage.md) at <code>organization</code>.
- [ListBusiestGraphs](operations/API_ListBusiestGraphs.md) at <code>organization</code>.
- [ListQuotas](operations/API_ListQuotas.md) at <code>organization</code>.
- [ListRates](operations/API_ListRates.md) at <code>organization</code>.
- [ListUsageDays](operations/API_ListUsageDays.md) at <code>organization</code>.
- [ListUsageLineItems](operations/API_ListUsageLineItems.md) at <code>organization</code>.
- [UpdateOrganization](operations/API_UpdateOrganization.md) at <code>organization</code>.

#### PrincipalPolicy

- [DeletePrincipalPolicy](operations/API_DeletePrincipalPolicy.md) at <code>organization</code>.
- [GetPrincipalPolicy](operations/API_GetPrincipalPolicy.md) at <code>organization</code>.
- [PutPrincipalPolicy](operations/API_PutPrincipalPolicy.md) at <code>organization</code>.

#### RoleBinding

- [DeleteRoleBinding](operations/API_DeleteRoleBinding.md) at <code>organization</code>; granting or revoking <code>accessAdmin</code> requires holders of <code>owner</code> at a scope covering the binding; granting or revoking <code>auditAdmin</code> requires holders of <code>owner</code> at a scope covering the binding; granting or revoking <code>owner</code> requires holders of <code>owner</code> at a scope covering the binding.
- [ListRoleBindings](operations/API_ListRoleBindings.md) at <code>organization</code>.
- [PutRoleBinding](operations/API_PutRoleBinding.md) at <code>organization</code>; granting or revoking <code>accessAdmin</code> requires holders of <code>owner</code> at a scope covering the binding; granting or revoking <code>auditAdmin</code> requires holders of <code>owner</code> at a scope covering the binding; granting or revoking <code>owner</code> requires holders of <code>owner</code> at a scope covering the binding.

#### ServiceAccount

- [CreateServiceAccount](operations/API_CreateServiceAccount.md) at <code>organization</code>.
- [DeleteServiceAccount](operations/API_DeleteServiceAccount.md) at <code>organization</code>.
- [GetServiceAccount](operations/API_GetServiceAccount.md) at <code>organization</code>.
- [ListServiceAccounts](operations/API_ListServiceAccounts.md) at <code>organization</code>.
- [UpdateServiceAccount](operations/API_UpdateServiceAccount.md) at <code>organization</code>.

#### ServiceAccountApiKey

- [CreateServiceAccountApiKey](operations/API_CreateServiceAccountApiKey.md) at <code>organization</code>.
- [DeleteServiceAccountApiKey](operations/API_DeleteServiceAccountApiKey.md) at <code>organization</code>.
- [DeleteServiceAccountApiKeyExpiration](operations/API_DeleteServiceAccountApiKeyExpiration.md) at <code>organization</code>.
- [GetServiceAccountApiKey](operations/API_GetServiceAccountApiKey.md) at <code>organization</code>.
- [ListServiceAccountApiKeys](operations/API_ListServiceAccountApiKeys.md) at <code>organization</code>.
- [PutServiceAccountApiKeyExpiration](operations/API_PutServiceAccountApiKeyExpiration.md) at <code>organization</code>.

#### SpendCap

- [DeleteSpendCap](operations/API_DeleteSpendCap.md) at <code>organization</code>.
- [GetSpendCap](operations/API_GetSpendCap.md) at <code>organization</code>.
- [PutSpendCap](operations/API_PutSpendCap.md) at <code>organization</code>.

### `accessAdmin`

<p>Manage members, API keys, service accounts and non-privileged role bindings; read the organization's settings.</p>

- Scopes: <code>organization</code>.
- Held by: <code>user</code>.
- Assigned by: holders of <code>owner</code> only.

Allows (each entry describes one authorization clause; other clauses and assignment restrictions still apply):

#### Invitation

- [CreateInvitation](operations/API_CreateInvitation.md) at <code>organization</code>; granting or revoking <code>accessAdmin</code> requires holders of <code>owner</code> at a scope covering the binding; granting or revoking <code>auditAdmin</code> requires holders of <code>owner</code> at a scope covering the binding; granting or revoking <code>owner</code> requires holders of <code>owner</code> at a scope covering the binding.
- [CreateInvitation](operations/API_CreateInvitation.md) at <code>organization</code>; granting or revoking <code>accessAdmin</code> requires holders of <code>owner</code> at a scope covering the binding; granting or revoking <code>auditAdmin</code> requires holders of <code>owner</code> at a scope covering the binding; granting or revoking <code>owner</code> requires holders of <code>owner</code> at a scope covering the binding.
- [DeleteInvitation](operations/API_DeleteInvitation.md) at <code>organization</code>; granting or revoking <code>accessAdmin</code> requires holders of <code>owner</code> at a scope covering the binding; granting or revoking <code>auditAdmin</code> requires holders of <code>owner</code> at a scope covering the binding; granting or revoking <code>owner</code> requires holders of <code>owner</code> at a scope covering the binding.
- [ListInvitations](operations/API_ListInvitations.md) at <code>organization</code>.

#### Member

- [DeleteMember](operations/API_DeleteMember.md) at <code>organization</code>; checked by the service; granting or revoking <code>accessAdmin</code> requires holders of <code>owner</code> at a scope covering the binding; granting or revoking <code>auditAdmin</code> requires holders of <code>owner</code> at a scope covering the binding; granting or revoking <code>owner</code> requires holders of <code>owner</code> at a scope covering the binding.
- [GetMember](operations/API_GetMember.md) at <code>organization</code>.
- [ListMembers](operations/API_ListMembers.md) at <code>organization</code>.
- [PutMember](operations/API_PutMember.md) at <code>organization</code>; granting or revoking <code>accessAdmin</code> requires holders of <code>owner</code> at a scope covering the binding; granting or revoking <code>auditAdmin</code> requires holders of <code>owner</code> at a scope covering the binding; granting or revoking <code>owner</code> requires holders of <code>owner</code> at a scope covering the binding.

#### Organization

- [GetOrganization](operations/API_GetOrganization.md) at <code>organization</code>.
- [ListQuotas](operations/API_ListQuotas.md) at <code>organization</code>.

#### PrincipalPolicy

- [GetPrincipalPolicy](operations/API_GetPrincipalPolicy.md) at <code>organization</code>.

#### RoleBinding

- [DeleteRoleBinding](operations/API_DeleteRoleBinding.md) at <code>organization</code>; granting or revoking <code>accessAdmin</code> requires holders of <code>owner</code> at a scope covering the binding; granting or revoking <code>auditAdmin</code> requires holders of <code>owner</code> at a scope covering the binding; granting or revoking <code>owner</code> requires holders of <code>owner</code> at a scope covering the binding.
- [ListRoleBindings](operations/API_ListRoleBindings.md) at <code>organization</code>.
- [PutRoleBinding](operations/API_PutRoleBinding.md) at <code>organization</code>; granting or revoking <code>accessAdmin</code> requires holders of <code>owner</code> at a scope covering the binding; granting or revoking <code>auditAdmin</code> requires holders of <code>owner</code> at a scope covering the binding; granting or revoking <code>owner</code> requires holders of <code>owner</code> at a scope covering the binding.

#### ServiceAccount

- [CreateServiceAccount](operations/API_CreateServiceAccount.md) at <code>organization</code>.
- [DeleteServiceAccount](operations/API_DeleteServiceAccount.md) at <code>organization</code>.
- [GetServiceAccount](operations/API_GetServiceAccount.md) at <code>organization</code>.
- [ListServiceAccounts](operations/API_ListServiceAccounts.md) at <code>organization</code>.
- [UpdateServiceAccount](operations/API_UpdateServiceAccount.md) at <code>organization</code>.

#### ServiceAccountApiKey

- [CreateServiceAccountApiKey](operations/API_CreateServiceAccountApiKey.md) at <code>organization</code>.
- [DeleteServiceAccountApiKey](operations/API_DeleteServiceAccountApiKey.md) at <code>organization</code>.
- [DeleteServiceAccountApiKeyExpiration](operations/API_DeleteServiceAccountApiKeyExpiration.md) at <code>organization</code>.
- [GetServiceAccountApiKey](operations/API_GetServiceAccountApiKey.md) at <code>organization</code>.
- [ListServiceAccountApiKeys](operations/API_ListServiceAccountApiKeys.md) at <code>organization</code>.
- [PutServiceAccountApiKeyExpiration](operations/API_PutServiceAccountApiKeyExpiration.md) at <code>organization</code>.

### `graphAdmin`

<p>Read, write, configure and delete graphs in the binding's graph scope. Creates graphs only in allGraphs scope.</p>

- Scopes: <code>allGraphs</code>, <code>graph</code>.
- Held by: <code>user</code>, <code>serviceAccount</code>.

Allows (each entry describes one authorization clause; other clauses and assignment restrictions still apply):

#### ExportJob

- [CancelExport](operations/API_CancelExport.md) at <code>allGraphs</code>, <code>graph</code>.
- [CreateExport](operations/API_CreateExport.md) at <code>allGraphs</code>, <code>graph</code>.
- [GetExport](operations/API_GetExport.md) at <code>allGraphs</code>, <code>graph</code>.
- [ListExports](operations/API_ListExports.md) at <code>allGraphs</code>, <code>graph</code>.
- [StartExport](operations/API_StartExport.md) at <code>allGraphs</code>, <code>graph</code>.

#### Graph

- [CreateGraph](operations/API_CreateGraph.md) at <code>allGraphs</code>.
- [DeleteGraph](operations/API_DeleteGraph.md) at <code>allGraphs</code>, <code>graph</code>.
- [EstimateQuery](operations/API_EstimateQuery.md) at <code>allGraphs</code>, <code>graph</code>.
- [ExecuteQuery](operations/API_ExecuteQuery.md) at <code>allGraphs</code>, <code>graph</code>.
- [ExecuteQuery](operations/API_ExecuteQuery.md) at <code>allGraphs</code>, <code>graph</code>; checked by the service.
- [GetGraph](operations/API_GetGraph.md) at <code>allGraphs</code>, <code>graph</code>.
- [GetGraphHistoryPolicy](operations/API_GetGraphHistoryPolicy.md) at <code>allGraphs</code>, <code>graph</code>.
- [GetGraphMetrics](operations/API_GetGraphMetrics.md) at <code>allGraphs</code>, <code>graph</code>.
- [PutGraphGroupMembership](operations/API_PutGraphGroupMembership.md) at <code>allGraphs</code>, <code>graph</code>.
- [PutGraphHistoryPolicy](operations/API_PutGraphHistoryPolicy.md) at <code>allGraphs</code>, <code>graph</code>.
- [RevertGraph](operations/API_RevertGraph.md) at <code>allGraphs</code>, <code>graph</code>.
- [TestExportDestination](operations/API_TestExportDestination.md) at <code>allGraphs</code>, <code>graph</code>.
- [UpdateGraph](operations/API_UpdateGraph.md) at <code>allGraphs</code>, <code>graph</code>.

#### GraphHistory

- [GetGraphHistory](operations/API_GetGraphHistory.md) at <code>allGraphs</code>, <code>graph</code>; as the service decides: The history of a graph this binding covers, while the graph is live.
- [ListGraphHistoryIntervals](operations/API_ListGraphHistoryIntervals.md) at <code>allGraphs</code>, <code>graph</code>; as the service decides: The history of a graph this binding covers, while the graph is live.

#### GraphRestoreJob

- [CreateGraphRestoreJob](operations/API_CreateGraphRestoreJob.md) at <code>allGraphs</code>.

#### ImportJob

- [CancelImport](operations/API_CancelImport.md) at <code>allGraphs</code>, <code>graph</code>.
- [CompleteImportFileUpload](operations/API_CompleteImportFileUpload.md) at <code>allGraphs</code>, <code>graph</code>.
- [CreateImport](operations/API_CreateImport.md) at <code>allGraphs</code>, <code>graph</code>.
- [GetImport](operations/API_GetImport.md) at <code>allGraphs</code>, <code>graph</code>.
- [StartImport](operations/API_StartImport.md) at <code>allGraphs</code>, <code>graph</code>.
- [StartImportFileUpload](operations/API_StartImportFileUpload.md) at <code>allGraphs</code>, <code>graph</code>.

#### Index

- [CreateIndex](operations/API_CreateIndex.md) at <code>allGraphs</code>, <code>graph</code>.
- [DeleteIndex](operations/API_DeleteIndex.md) at <code>allGraphs</code>, <code>graph</code>.
- [GetIndex](operations/API_GetIndex.md) at <code>allGraphs</code>, <code>graph</code>.
- [ListIndexes](operations/API_ListIndexes.md) at <code>allGraphs</code>, <code>graph</code>.

#### QueryJob

- [CancelQueryJob](operations/API_CancelQueryJob.md) at <code>allGraphs</code>, <code>graph</code>.
- [CancelQueryJob](operations/API_CancelQueryJob.md) at <code>allGraphs</code>, <code>graph</code>; checked by the service.
- [CreateQueryJob](operations/API_CreateQueryJob.md) at <code>allGraphs</code>, <code>graph</code>.
- [CreateQueryJob](operations/API_CreateQueryJob.md) at <code>allGraphs</code>, <code>graph</code>; checked by the service.
- [GetQueryJob](operations/API_GetQueryJob.md) at <code>allGraphs</code>, <code>graph</code>.
- [ListQueryJobResults](operations/API_ListQueryJobResults.md) at <code>allGraphs</code>, <code>graph</code>.
- [ListQueryJobs](operations/API_ListQueryJobs.md) at <code>allGraphs</code>, <code>graph</code>.

#### Write

- [GetWrite](operations/API_GetWrite.md) at <code>allGraphs</code>, <code>graph</code>.

### `graphCreator`

<p>Create graphs in the organization and receive graphAdmin on each, unless allGraphs graphAdmin already covers it. Grants no access to existing graphs.</p>

- Scopes: <code>organization</code>.
- Held by: <code>user</code>, <code>serviceAccount</code>.

Allows (each entry describes one authorization clause; other clauses and assignment restrictions still apply):

#### Graph

- [CreateGraph](operations/API_CreateGraph.md) at <code>organization</code>.

### `graphGroupAdmin`

<p>Manage graph groups and membership without granting access to graph data.</p>

- Scopes: <code>organization</code>.
- Held by: <code>user</code>, <code>serviceAccount</code>.

Allows (each entry describes one authorization clause; other clauses and assignment restrictions still apply):

#### Graph

- [CreateGraph](operations/API_CreateGraph.md) at <code>organization</code>; when a condition on the input holds.
- [PutGraphGroupMembership](operations/API_PutGraphGroupMembership.md) at <code>organization</code>.

#### GraphGroup

- [CreateGraphGroup](operations/API_CreateGraphGroup.md) at <code>organization</code>.
- [DeleteGraphGroup](operations/API_DeleteGraphGroup.md) at <code>organization</code>.
- [GetGraphGroup](operations/API_GetGraphGroup.md) at <code>organization</code>.
- [ListGraphGroups](operations/API_ListGraphGroups.md) at <code>organization</code>.
- [UpdateGraphGroup](operations/API_UpdateGraphGroup.md) at <code>organization</code>.

### `graphWriter`

<p>Read and write graph data in the binding's graph scope.</p>

- Scopes: <code>allGraphs</code>, <code>graph</code>.
- Held by: <code>user</code>, <code>serviceAccount</code>.

Allows (each entry describes one authorization clause; other clauses and assignment restrictions still apply):

#### Graph

- [EstimateQuery](operations/API_EstimateQuery.md) at <code>allGraphs</code>, <code>graph</code>.
- [ExecuteQuery](operations/API_ExecuteQuery.md) at <code>allGraphs</code>, <code>graph</code>.
- [ExecuteQuery](operations/API_ExecuteQuery.md) at <code>allGraphs</code>, <code>graph</code>; checked by the service.
- [GetGraph](operations/API_GetGraph.md) at <code>allGraphs</code>, <code>graph</code>.
- [GetGraphHistoryPolicy](operations/API_GetGraphHistoryPolicy.md) at <code>allGraphs</code>, <code>graph</code>.
- [GetGraphMetrics](operations/API_GetGraphMetrics.md) at <code>allGraphs</code>, <code>graph</code>.
- [RevertGraph](operations/API_RevertGraph.md) at <code>allGraphs</code>, <code>graph</code>.

#### ImportJob

- [CancelImport](operations/API_CancelImport.md) at <code>allGraphs</code>, <code>graph</code>.
- [CompleteImportFileUpload](operations/API_CompleteImportFileUpload.md) at <code>allGraphs</code>, <code>graph</code>.
- [CreateImport](operations/API_CreateImport.md) at <code>allGraphs</code>, <code>graph</code>.
- [GetImport](operations/API_GetImport.md) at <code>allGraphs</code>, <code>graph</code>.
- [StartImport](operations/API_StartImport.md) at <code>allGraphs</code>, <code>graph</code>.
- [StartImportFileUpload](operations/API_StartImportFileUpload.md) at <code>allGraphs</code>, <code>graph</code>.

#### Index

- [GetIndex](operations/API_GetIndex.md) at <code>allGraphs</code>, <code>graph</code>.
- [ListIndexes](operations/API_ListIndexes.md) at <code>allGraphs</code>, <code>graph</code>.

#### QueryJob

- [CancelQueryJob](operations/API_CancelQueryJob.md) at <code>allGraphs</code>, <code>graph</code>.
- [CancelQueryJob](operations/API_CancelQueryJob.md) at <code>allGraphs</code>, <code>graph</code>; checked by the service.
- [CreateQueryJob](operations/API_CreateQueryJob.md) at <code>allGraphs</code>, <code>graph</code>.
- [CreateQueryJob](operations/API_CreateQueryJob.md) at <code>allGraphs</code>, <code>graph</code>; checked by the service.
- [GetQueryJob](operations/API_GetQueryJob.md) at <code>allGraphs</code>, <code>graph</code>.
- [ListQueryJobResults](operations/API_ListQueryJobResults.md) at <code>allGraphs</code>, <code>graph</code>.
- [ListQueryJobs](operations/API_ListQueryJobs.md) at <code>allGraphs</code>, <code>graph</code>.

#### Write

- [GetWrite](operations/API_GetWrite.md) at <code>allGraphs</code>, <code>graph</code>.

### `graphReader`

<p>Read graph data in the binding's graph scope.</p>

- Scopes: <code>allGraphs</code>, <code>graph</code>.
- Held by: <code>user</code>, <code>serviceAccount</code>.

Allows (each entry describes one authorization clause; other clauses and assignment restrictions still apply):

#### Graph

- [EstimateQuery](operations/API_EstimateQuery.md) at <code>allGraphs</code>, <code>graph</code>.
- [ExecuteQuery](operations/API_ExecuteQuery.md) at <code>allGraphs</code>, <code>graph</code>.
- [GetGraph](operations/API_GetGraph.md) at <code>allGraphs</code>, <code>graph</code>.
- [GetGraphHistoryPolicy](operations/API_GetGraphHistoryPolicy.md) at <code>allGraphs</code>, <code>graph</code>.
- [GetGraphMetrics](operations/API_GetGraphMetrics.md) at <code>allGraphs</code>, <code>graph</code>.

#### ImportJob

- [GetImport](operations/API_GetImport.md) at <code>allGraphs</code>, <code>graph</code>.

#### Index

- [GetIndex](operations/API_GetIndex.md) at <code>allGraphs</code>, <code>graph</code>.
- [ListIndexes](operations/API_ListIndexes.md) at <code>allGraphs</code>, <code>graph</code>.

#### QueryJob

- [CancelQueryJob](operations/API_CancelQueryJob.md) at <code>allGraphs</code>, <code>graph</code>.
- [CreateQueryJob](operations/API_CreateQueryJob.md) at <code>allGraphs</code>, <code>graph</code>.
- [GetQueryJob](operations/API_GetQueryJob.md) at <code>allGraphs</code>, <code>graph</code>.
- [ListQueryJobResults](operations/API_ListQueryJobResults.md) at <code>allGraphs</code>, <code>graph</code>.
- [ListQueryJobs](operations/API_ListQueryJobs.md) at <code>allGraphs</code>, <code>graph</code>.

### `usageViewer`

<p>View usage, rates and billing line items.</p>

- Scopes: <code>organization</code>.
- Held by: <code>user</code>, <code>serviceAccount</code>.

Allows (each entry describes one authorization clause; other clauses and assignment restrictions still apply):

#### Balance

- [GetBalance](operations/API_GetBalance.md) at <code>organization</code>.

#### Organization

- [GetOrganizationMetrics](operations/API_GetOrganizationMetrics.md) at <code>organization</code>.
- [GetUsage](operations/API_GetUsage.md) at <code>organization</code>.
- [ListBusiestGraphs](operations/API_ListBusiestGraphs.md) at <code>organization</code>.
- [ListRates](operations/API_ListRates.md) at <code>organization</code>.
- [ListUsageDays](operations/API_ListUsageDays.md) at <code>organization</code>.
- [ListUsageLineItems](operations/API_ListUsageLineItems.md) at <code>organization</code>.

#### SpendCap

- [GetSpendCap](operations/API_GetSpendCap.md) at <code>organization</code>.

### `auditViewer`

<p>Read the organization's audit history and configuration.</p>

- Scopes: <code>organization</code>.
- Held by: <code>user</code>, <code>serviceAccount</code>.

Allows (each entry describes one authorization clause; other clauses and assignment restrictions still apply):

#### AuditConfiguration

- [GetAuditConfiguration](operations/API_GetAuditConfiguration.md) at <code>organization</code>.

#### AuditSearch

- [GetAuditSearch](operations/API_GetAuditSearch.md) at <code>organization</code>.
- [StartAuditSearch](operations/API_StartAuditSearch.md) at <code>organization</code>.

### `auditAdmin`

<p>Read and change the organization's audit configuration, including turning auditing off. Only an owner may grant it.</p>

- Scopes: <code>organization</code>.
- Held by: <code>user</code>.
- Assigned by: holders of <code>owner</code> only.

Allows (each entry describes one authorization clause; other clauses and assignment restrictions still apply):

#### AuditConfiguration

- [GetAuditConfiguration](operations/API_GetAuditConfiguration.md) at <code>organization</code>.
- [PutAuditConfiguration](operations/API_PutAuditConfiguration.md) at <code>organization</code>.

#### AuditSearch

- [GetAuditSearch](operations/API_GetAuditSearch.md) at <code>organization</code>.
- [StartAuditSearch](operations/API_StartAuditSearch.md) at <code>organization</code>.

### `backupViewer`

<p>Inspect recovery metadata without restoring graph data.</p>

- Scopes: <code>organization</code>.
- Held by: <code>user</code>, <code>serviceAccount</code>.

Allows (each entry describes one authorization clause; other clauses and assignment restrictions still apply):

#### GraphBackup

- [GetGraphBackup](operations/API_GetGraphBackup.md) at <code>organization</code>.
- [ListGraphBackups](operations/API_ListGraphBackups.md) at <code>organization</code>.

#### GraphBackupSchedule

- [GetGraphBackupSchedule](operations/API_GetGraphBackupSchedule.md) at <code>organization</code>.
- [ListGraphBackupSchedules](operations/API_ListGraphBackupSchedules.md) at <code>organization</code>.

### `backupAdmin`

<p>Manage organization backups and schedules; source and target graph grants are also required.</p>

- Scopes: <code>organization</code>.
- Held by: <code>user</code>, <code>serviceAccount</code>.

Allows (each entry describes one authorization clause; other clauses and assignment restrictions still apply):

#### GraphBackup

- [CreateGraphBackup](operations/API_CreateGraphBackup.md) at <code>organization</code>.
- [DeleteGraphBackup](operations/API_DeleteGraphBackup.md) at <code>organization</code>.
- [GetGraphBackup](operations/API_GetGraphBackup.md) at <code>organization</code>.
- [ListGraphBackups](operations/API_ListGraphBackups.md) at <code>organization</code>.
- [UpdateGraphBackup](operations/API_UpdateGraphBackup.md) at <code>organization</code>.

#### GraphBackupSchedule

- [CreateGraphBackupSchedule](operations/API_CreateGraphBackupSchedule.md) at <code>organization</code>.
- [CreateGraphBackupSchedule](operations/API_CreateGraphBackupSchedule.md) at <code>organization</code>.
- [DeleteGraphBackupSchedule](operations/API_DeleteGraphBackupSchedule.md) at <code>organization</code>.
- [GetGraphBackupSchedule](operations/API_GetGraphBackupSchedule.md) at <code>organization</code>.
- [ListGraphBackupSchedules](operations/API_ListGraphBackupSchedules.md) at <code>organization</code>.
- [UpdateGraphBackupSchedule](operations/API_UpdateGraphBackupSchedule.md) at <code>organization</code>.

#### GraphRestoreJob

- [CreateGraphRestoreJob](operations/API_CreateGraphRestoreJob.md) at <code>organization</code>; when a condition on the input holds.

### `historyReader`

<p>Read retained graph history, including retired sources, in the binding scope.</p>

- Scopes: <code>allHistories</code>, <code>history</code>.
- Held by: <code>user</code>, <code>serviceAccount</code>.

Allows (each entry describes one authorization clause; other clauses and assignment restrictions still apply):

#### GraphHistory

- [GetGraphHistory](operations/API_GetGraphHistory.md) at <code>allHistories</code>, <code>history</code>.
- [ListGraphHistoryIntervals](operations/API_ListGraphHistoryIntervals.md) at <code>allHistories</code>, <code>history</code>.

### `historyAdmin`

<p>Read and restore retained graph history in the binding scope.</p>

- Scopes: <code>allHistories</code>, <code>history</code>.
- Held by: <code>user</code>, <code>serviceAccount</code>.

Allows (each entry describes one authorization clause; other clauses and assignment restrictions still apply):

#### GraphHistory

- [DeleteGraphHistory](operations/API_DeleteGraphHistory.md) at <code>allHistories</code>, <code>history</code>.
- [GetGraphHistory](operations/API_GetGraphHistory.md) at <code>allHistories</code>, <code>history</code>.
- [ListGraphHistoryIntervals](operations/API_ListGraphHistoryIntervals.md) at <code>allHistories</code>, <code>history</code>.

#### GraphRestoreJob

- [CreateGraphRestoreJob](operations/API_CreateGraphRestoreJob.md) at <code>allHistories</code>, <code>history</code>; when a condition on the input holds.
