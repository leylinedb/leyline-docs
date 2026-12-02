# OrganizationStatus

<p>Whether an organization can be used.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>ACTIVE</code> | <code>&quot;active&quot;</code> | <p>Normal operation.</p>  |
| <code>SUSPENDED</code> | <code>&quot;suspended&quot;</code> | <p>The organization is suspended. Metadata reads and cleanup remain available; new billable work and most changes are refused with <code>organizationSuspended</code>. Existing data remains until the applicable retention or account-deletion policy removes it.</p> <p>Permitted cleanup operations are <a href="../operations/API_DeleteGraph.md">DeleteGraph</a>, <a href="../operations/API_DeleteGraphGroup.md">DeleteGraphGroup</a>, <a href="../operations/API_DeleteIndex.md">DeleteIndex</a>, <a href="../operations/API_DeleteGraphBackup.md">DeleteGraphBackup</a>, <a href="../operations/API_DeleteGraphBackupSchedule.md">DeleteGraphBackupSchedule</a>, <a href="../operations/API_DeleteGraphHistory.md">DeleteGraphHistory</a>, <a href="../operations/API_CancelImport.md">CancelImport</a>, <a href="../operations/API_CancelExport.md">CancelExport</a>, <a href="../operations/API_CancelQueryJob.md">CancelQueryJob</a>, <a href="../operations/API_DeleteSpendCap.md">DeleteSpendCap</a>, <a href="../operations/API_DeleteOrganization.md">DeleteOrganization</a>, <a href="../operations/API_PutMember.md">PutMember</a>, <a href="../operations/API_DeleteMember.md">DeleteMember</a>, <a href="../operations/API_PutRoleBinding.md">PutRoleBinding</a>, <a href="../operations/API_DeleteRoleBinding.md">DeleteRoleBinding</a>, <a href="../operations/API_DeleteInvitation.md">DeleteInvitation</a>, <a href="../operations/API_PutServiceAccountApiKeyExpiration.md">PutServiceAccountApiKeyExpiration</a>, <a href="../operations/API_DeleteServiceAccountApiKeyExpiration.md">DeleteServiceAccountApiKeyExpiration</a>, <a href="../operations/API_DeleteServiceAccountApiKey.md">DeleteServiceAccountApiKey</a>, <a href="../operations/API_DeleteServiceAccount.md">DeleteServiceAccount</a>, and, for reading what happened while suspended, <a href="../operations/API_StartAuditSearch.md">StartAuditSearch</a>.</p> <p>Work already accepted can finish. Scheduled backups and history capture stop until reinstatement. An exhausted balance or prolonged inactivity can cause suspension; adding credit can reinstate an organization suspended for those reasons. Other suspensions require support.</p>  |
| <code>DELETED</code> | <code>&quot;deleted&quot;</code> | <p>Scheduled for removal. Nothing further can be done with it.</p>  |
