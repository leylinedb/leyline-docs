# UpdateGraphBackupSchedule

<p>Update a backup schedule using its current revision.</p>
<p>Omitted fields keep their values. Supply at least one change. Changes
apply to future backups; existing backups keep their expiration.
A stale revision or a change to a deleted schedule returns
<a href="../shapes/ConflictException.md">ConflictException</a>. To delete a schedule, use <a href="../operations/API_DeleteGraphBackupSchedule.md">DeleteGraphBackupSchedule</a>.</p>
<p>A change that leaves the schedule enabled, including a rename, also
requires permission to create backups in the organization and read the
source graph. The source graph must still exist.</p>
<p>Extra destinations have the same quotas as at creation:
<code>organization.backupCopyRegions</code> and
<code>organization.distinctBackupCopyRegions</code>. Exceeding either returns
<a href="../shapes/ServiceQuotaExceededException.md">ServiceQuotaExceededException</a> without changing the schedule.
Removing destinations is allowed.</p>

Protocol: <code>crucibleJson</code>.

## Authentication

- Bearer token (<code>crucible.api#httpBearerAuth</code>): send <code>Authorization: Bearer &lt;token&gt;</code>.

## Authorization

<p>Granted by <code>owner</code> or <code>backupAdmin</code> at <code>organization</code>.</p>

## Request syntax

```http
PATCH /v1/organizations/{organizationId}/graph-backup-schedules/{scheduleId} HTTP/1.1
Content-Type: application/json
Authorization: Bearer {token}
Leyline-Version: 2026-12-15
Leyline-Expected-Revision: {expectedRevision}
```

<code>Leyline-Version</code> names the release this page describes. A request without it is refused with HTTP 400, except for a sender-signed operation, which is served at the current release.

### Request parameters

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>path: organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>scheduleId</code> | <code>path: scheduleId</code> | [GraphBackupScheduleId](../shapes/GraphBackupScheduleId.md) | Yes | — | length: <code>{&quot;max&quot;:41,&quot;min&quot;:36}</code>; pattern: <code>&quot;^gbs[_-]([a-z]{3}[0-9]-)?[0-9a-f]{32}$&quot;</code> | <p>The service-assigned schedule identifier.</p>  |
| <code>expectedRevision</code> | <code>headers: Leyline-Expected-Revision</code> | [Revision](../shapes/Revision.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[0-9A-Za-z]+$&quot;</code> | <p>The current revision returned by a resource read. A stale value returns ConflictException. Read again and reconcile before submitting a new request.</p>  |

### Request body

```json
{
  "clientToken": "<string>",
  "name": "<string>",
  "status": "<enum>",
  "frequency": "<enum>",
  "retentionSeconds": "<integer>",
  "additionalRegions": "<list>"
}
```

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>clientToken</code> | <code>body: clientToken</code> | [ClientToken](../shapes/ClientToken.md) | No | — | length: <code>{&quot;max&quot;:128,&quot;min&quot;:8}</code>; pattern: <code>&quot;^[A-Za-z0-9._-]+$&quot;</code> | <p>Stable token for this logical request. Generated clients populate it when omitted; reuse it to retry after a lost response.</p>  |
| <code>name</code> | <code>body: name</code> | [BackupScheduleName](../shapes/BackupScheduleName.md) | No | — | length: <code>{&quot;max&quot;:200,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\x00-\\x1F\\x7F-\\x9F]+$&quot;</code> | <p>Omit this field to leave it unchanged; send null to clear it.</p> <p>Send <code>null</code> to clear.</p>  <strong>Clearable:</strong> send <code>null</code> to clear; omit to leave unchanged. |
| <code>status</code> | <code>body: status</code> | [GraphBackupScheduleActivation](../shapes/GraphBackupScheduleActivation.md) | No | — | — | <p>Set the activation state. Omit this field to keep the current state.</p>  |
| <code>frequency</code> | <code>body: frequency</code> | [GraphBackupFrequency](../shapes/GraphBackupFrequency.md) | No | — | — | <p>How often to create a backup.</p>  |
| <code>retentionSeconds</code> | <code>body: retentionSeconds</code> | [BackupScheduleRetentionInputSeconds](../shapes/BackupScheduleRetentionInputSeconds.md) | No | — | range: <code>{&quot;max&quot;:316224000,&quot;min&quot;:3600}</code> | <p>The retention for future backups. Omit to keep the current duration.</p>  |
| <code>additionalRegions</code> | <code>body: additionalRegions</code> | [AdditionalBackupRegions](../shapes/AdditionalBackupRegions.md) | No | — | length: <code>{&quot;max&quot;:8,&quot;min&quot;:null}</code> | <p>Omission keeps the current selection; [] removes future copies.</p>  |

## Response syntax

```http
HTTP/1.1 200
Content-Type: application/json
```

### Response body

```json
{
  "schedule": "<structure>",
  "appliedRevision": "<string>",
  "replayed": "<boolean>"
}
```

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>schedule</code> | <code>body: schedule</code> | [GraphBackupScheduleData](../shapes/GraphBackupScheduleData.md) | Yes | — | — | <p>The backup schedule's current configuration and state.</p>  |
| <code>appliedRevision</code> | <code>body: appliedRevision</code> | [Revision](../shapes/Revision.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[0-9A-Za-z]+$&quot;</code> | <p>The revision applied by the original request, including on replay.</p>  |
| <code>replayed</code> | <code>body: replayed</code> | [Replayed](../shapes/Replayed.md) | Yes | — | — | <p>Whether this request returns an earlier change's outcome without applying it again.</p>  |

## Errors

| Error | Code | HTTP status | Fault | Retryable | Description |
|---|---|---|---|---|---|
| [ConflictException](../shapes/ConflictException.md) | <code>ConflictException</code> | 409 | client | No | <p>The request conflicts with the current resource state.</p> <p>Use <code>reason</code> to choose recovery. For a revision mismatch, read the resource again and reconcile changes before submitting a new request. For temporary conflicts such as <code>historyPolicyPending</code>, <code>historyCommitPending</code>, <code>organizationMoving</code>, <code>compactionPending</code>, or <code>materializationPending</code>, wait as directed by <code>Retry-After</code> before retrying.</p> <p>For <code>concurrentModification</code> or <code>writeOutcomeUnknown</code>, retry with the original <code>clientToken</code> and identical inputs. A new token can submit a second logical write.</p> <p><code>writeConflict</code> and <code>processingExhausted</code> are final refusals of a write: nothing was applied and its <code>clientToken</code> is spent, so do not retry with it. Submit the write again as a new write with a new <code>clientToken</code>.</p>  |
| [ResourceNotFoundException](../shapes/ResourceNotFoundException.md) | <code>ResourceNotFoundException</code> | 404 | client | No | <p>The request names something that does not exist.</p> <p>Also returned for something that exists but belongs to another organization: whether a thing exists is itself private to the organization that owns it.</p>  |
| [ServiceQuotaExceededException](../shapes/ServiceQuotaExceededException.md) | <code>ServiceQuotaExceededException</code> | 402 | client | No | <p>A resource or spending quota has been reached.</p> <p>Use <code>quotaCode</code> to choose recovery. Remove an unneeded resource, change the applicable limit, or request a quota increase. Daily quotas clear at the next UTC day; waiting briefly does not resolve them.</p> <p>For <code>organization.monthlySpendCap</code>, raise or remove the cap, or wait for the next UTC month. <code>month</code> and <code>monthlyLimitMicroUsd</code> identify the affected month and cap.</p> <p>For <code>organization.balance</code>, add credit or reduce the cost reserved by active work. Rates play no part in the decision. A personal organization created at signup is admitted while no usage has been priced against it in the current month. Long-running work can be refused when its estimated maximum cost exceeds the amount available after existing reservations.</p> <p>A spending refusal does not delete stored data. Metadata reads and permitted cleanup remain available. A spend cap is organization-wide and approximate: it is judged after usage is recorded, so spending can pass it.</p>  |
| [AccessDeniedException](../shapes/AccessDeniedException.md) | <code>AccessDeniedException</code> | 403 | client | No | <p>The request has no usable credentials, or the credentials do not permit this operation. Check the bearer token and the caller's role bindings.</p>  |
| [InternalServerException](../shapes/InternalServerException.md) | <code>InternalServerException</code> | 500 | server | Yes | <p>Leyline could not complete or confirm the request. A change might already have taken effect.</p> <p>Retry reads after any <code>Retry-After</code> delay. For a change with a <code>clientToken</code>, preserve the original token and inputs. For other changes, check current state and follow the operation's retry guidance. Include <code>requestId</code> when contacting support.</p>  |
| [ThrottlingException](../shapes/ThrottlingException.md) | <code>ThrottlingException</code> | 429 | client | Yes (throttling) | <p>The request exceeded a temporary rate or concurrency limit, or service capacity is temporarily unavailable.</p> <p>Follow <code>retryAfterSeconds</code> when present and retry with jittered backoff. For writes, preserve the original <code>clientToken</code> and inputs. <code>quotaCode</code> identifies a limit when available; it can be absent.</p>  |
| [ValidationException](../shapes/ValidationException.md) | <code>ValidationException</code> | 400 | client | No | <p>Something about the request itself is wrong, and repeating it unchanged will fail the same way.</p> <p><code>reason</code> says which kind of problem it was, and <code>fieldList</code> names the offending input where one field is to blame. A query that does not parse arrives here too: a syntax error is a problem with the request, not with the graph.</p>  |

<code>ConflictException</code> reasons (<code>reason</code>):

- <code>alreadyConfigured</code>: <p>The resource already has saved configuration and cannot be initialized again.</p>
- <code>alreadyExists</code>: <p>A resource with the requested identity or name already exists.</p>
- <code>alreadyFinished</code>: <p>The operation has already reached a terminal state.</p>
- <code>cancellationUnavailable</code>: <p>This operation cannot be cancelled in its current state.</p>
- <code>compactionPending</code>: <p>The graph needs compaction before it can publish more changes. This request changed nothing. Follow <code>Retry-After</code> and repeat the request with identical inputs and the original <code>clientToken</code>.</p>
- <code>concurrentModification</code>: <p>A concurrent write prevented this attempt from committing. Repeat the request, following <code>Retry-After</code> with bounded, jittered backoff; an operation that takes a <code>clientToken</code> repeats it with the same token and identical inputs.</p>
- <code>creditPurchasesNotOffered</code>: <p>Buying credit is not open to this organization yet, or not through the region the request was sent to (credit is sold through the public endpoint, not a request pinned to another region). Repeating the request does not help.</p>
- <code>fileAlreadyUploaded</code>: <p>The declared file has already been uploaded.</p>
- <code>generationNotReached</code>: <p>The graph has not reached the generation <code>readView.atLeastGeneration</code> asked to read through: the write that produced it has not landed here yet. This request changed nothing. Repeat it unchanged after <code>Retry-After</code>; if the generation never arrives, the write did not commit.</p>
- <code>graphQuarantined</code>: <p>The graph is quarantined by an operator. Metadata reads and cleanup remain available; queries, writes, jobs and other changes on this graph are refused until the quarantine is lifted.</p>
- <code>groupNotEmpty</code>: <p>Remove or retire the group's member graphs before deleting it.</p>
- <code>historyCommitPending</code>: <p>The commit is not yet available for historical selection. Wait for <code>Retry-After</code> and retry the same request.</p>
- <code>historyExpired</code>: <p>The selected state is older than retention keeps. Select a state at or after the history's <code>earliestReadableAt</code> (GetGraphHistory), or restore from a backup.</p>
- <code>historyGap</code>: <p>The selected state was committed while capture was off, and was never retained. Select a state inside one of the intervals ListGraphHistoryIntervals returns.</p>
- <code>historyNotEnabled</code>: <p>The graph has never retained history, so no past state can be selected. Enable retention with PutGraphHistoryPolicy; only states current when it applies, or committed after, become readable.</p>
- <code>historyPolicyPending</code>: <p>A retention policy has been recorded but the graph's home region has not applied it yet, so the request it governs cannot run. Retryable: poll GetGraphHistoryPolicy for <code>applied</code>, or retry as directed by <code>Retry-After</code>.</p>
- <code>identityAlreadyLinked</code>: <p>Identity ownership differs; account data has not been merged or moved.</p>
- <code>identityLinkRequired</code>: <p>Authenticate with the existing method before linking this identity.</p>
- <code>identityProviderNotConfigured</code>: <p>Google sign-in has not been configured for this deployment.</p>
- <code>invalidState</code>: <p>The resource is not in a state that permits this operation.</p>
- <code>invitationAlreadyAccepted</code>: <p>The invitation was already accepted.</p>
- <code>invitationEmailMismatch</code>: <p>The signed-in email does not match the invitation recipient.</p>
- <code>invitationEmailUnverified</code>: <p>Verify the invited email address before accepting.</p>
- <code>invitationExpired</code>: <p>The invitation expired. Request a new invitation.</p>
- <code>invitationRevoked</code>: <p>The invitation was revoked or its inviter can no longer invite members.</p>
- <code>jobFailed</code>: <p>The job failed or was cancelled, so it produced no results. Read the job (GetQueryJob); repeating the request cannot succeed. Submit a new job once the cause is fixed.</p>
- <code>keyAlreadyExists</code>: <p>An <a href="../operations/API_ExecuteQuery.md">ExecuteQuery</a> statement tried to use a key another node already holds, either in a <code>CREATE</code> or in a node rename. Nothing was written. Choose an unused key, or use <code>MERGE</code> to match an existing node.</p>
- <code>keyExpiryRequired</code>: <p>The organization's API key policy requires every key to expire, so a key cannot be changed to never expire. Give the key an expiry within the policy's limit. The response carries no <code>Retry-After</code>.</p>
- <code>lastOwner</code>: <p>The change would leave the organization without an owner. Give the owner role to another member first, then repeat the request. Waiting does not change the answer, so the response carries no <code>Retry-After</code>.</p>
- <code>materializationPending</code>: <p>The graph is temporarily unable to accept more synchronous writes. This request changed nothing. Follow <code>Retry-After</code> and retry with the original <code>clientToken</code> and identical inputs, using jittered backoff. Use <code>queued</code> if the write does not need an immediate result.</p>
- <code>mfaNotEnabled</code>: <p>The second factor is not turned on, so there is nothing to protect with recovery codes. Turn it on first.</p>
- <code>mfaRecentlyRecovered</code>: <p>This account's second factor was recovered in the last 24 hours, so creating API keys, changing billing and transferring ownership are refused until that time has passed.</p>
- <code>mfaRecoveryHoldCompleted</code>: <p>The 48-hour hold already completed and cannot be undone. The second factor is off; turn it on again.</p>
- <code>nodeHasRelationships</code>: <p>A statement deleted a node that still has relationships. Nothing was written. Delete the relationships first, or use <code>DETACH DELETE</code>.</p>
- <code>notAcceptingUploads</code>: <p>The import is no longer accepting file uploads.</p>
- <code>organizationDeletionNotReady</code>: <p>Organization cleanup is not complete. Retry deletion after it finishes.</p>
- <code>organizationMoving</code>: <p>The organization is moving to another region; its records cannot be changed, and no graph can be created in it, until the move completes. Retry after the move completes.</p>
- <code>organizationNotEmpty</code>: <p>Resources remain in the organization. Remove the resource identified by the conflict before retrying.</p>
- <code>organizationSuspended</code>: <p>The organization is suspended. Metadata reads and permitted cleanup remain available; new billable work and other changes are refused. Resume work after the organization is reinstated. See <a href="../shapes/OrganizationStatus.md">OrganizationStatus</a> for suspended behavior.</p>
- <code>processingExhausted</code>: <p>The write was refused for good. For a write that ran synchronously, its attempts were abandoned before any of them could commit, and nothing conflicted with it. A synchronous request that carries the <code>clientToken</code> of a write accepted as <code>queued</code> is answered with this when the writer could not apply that write within its processing attempts, or could not read its stored request back; <a href="../operations/API_GetWrite.md">GetWrite</a> gives which. Either way the statement was not at fault. Nothing was applied and its <code>clientToken</code> is spent, so a retry with that token cannot succeed and the response carries no <code>Retry-After</code>. Submit the write again as a new write with a new <code>clientToken</code>; if it repeats, contact support with the <code>requestId</code>.</p>
- <code>resourceBusy</code>: <p>Other work holds the graph: a running import, a query job or an index build. The conflict names that work in <code>resourceType</code> and <code>resourceId</code> when it can. This request changed nothing; repeat it once that work has finished, or cancel it where the API allows.</p>
- <code>resultsExpired</code>: <p>The job's results have expired and can no longer be read. Rerun the query as a new job.</p>
- <code>resultsNotReady</code>: <p>The job has not finished, so it has no results to list yet. Poll the job (GetQueryJob) and repeat the request unchanged once it has succeeded, or follow <code>Retry-After</code>.</p>
- <code>serviceAccountNotEmpty</code>: <p>Disable the account and remove its keys and bindings before deleting it.</p>
- <code>snapshotExpired</code>: <p>The snapshot for query continuation or a job expired. Start the query again without a token. Select the same <code>generation</code> to read the same state if it is still retained.</p>
- <code>staleMemberBindings</code>: <p>The person was removed from the organization and still holds role bindings from that membership, so they cannot return to it, whether by PutMember or by accepting an invitation. An administrator reviews and deletes those bindings (DeleteRoleBinding; ListRoleBindings finds them), then repeats the request.</p>
- <code>uploadIncomplete</code>: <p>The file's upload is not complete: a part, or the whole file, has not arrived. Nothing was assembled. Upload what <a href="../operations/API_StartImportFileUpload.md">StartImportFileUpload</a> lists, then call again.</p>
- <code>versionMismatch</code>: <p>The expected revision is stale. Read the resource again and reconcile the change before using a new token.</p>
- <code>writeConflict</code>: <p>The write was refused for good: its attempts to commit lost to concurrent writes that changed data it read or wrote. Nothing was applied and its <code>clientToken</code> is spent, so a retry with that token cannot succeed and the response carries no <code>Retry-After</code>. Submit the write again as a new write with a new <code>clientToken</code>.</p>
- <code>writeOutcomeUnknown</code>: <p>The write may have committed, but its outcome could not be confirmed. Retry the identical request with its original clientToken after Retry-After. This is not proof that the write failed: if it committed, the retry answers its original generation with replayed true.</p>

An error response names its code in the <code>X-Crucible-Error</code> header and in its JSON body.

## Idempotency and retries

Readonly: false. Idempotent: true.

Idempotency token: <code>clientToken</code>. SDKs send this automatically. When calling the API directly, send a unique value for each intended operation, and the same value when retrying it; a service may refuse a request without one.

## Examples

### Rename a disabled backup schedule


Request:

```http
PATCH /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graph-backup-schedules/gbs_0d7a8f617b7c4c45970db31f19d2ef2b HTTP/1.1
Content-Type: application/json
Leyline-Expected-Revision: 1

{
  "clientToken": "update-UpdateGraphBackupSchedule-example",
  "name": "people-archive"
}
```

Response:

```http
HTTP/1.1 200
Content-Type: application/json

{
  "appliedRevision": "2",
  "replayed": false,
  "schedule": {
    "additionalRegions": [],
    "configurationUpdatedAt": "2026-11-18T09:31:00Z",
    "createdAt": "2026-11-18T09:30:00Z",
    "createdBy": {
      "actorId": "550e8400-e29b-41d4-a716-446655440000",
      "actorType": "user",
      "label": "Grace"
    },
    "frequency": "daily",
    "id": "gbs_0d7a8f617b7c4c45970db31f19d2ef2b",
    "name": "people-archive",
    "organizationId": "o_01jc5x8m2q7r4t9v3w6y0z1a2b",
    "retentionSeconds": 86400,
    "revision": "2",
    "sourceGraphId": "g_01jc5xa3b4c5d6e7f8g9h0jkmn_iad",
    "sourceRegion": "us-east-1",
    "status": "disabled",
    "updatedAt": "2026-11-18T09:31:00Z",
    "updatedBy": {
      "actorId": "550e8400-e29b-41d4-a716-446655440000",
      "actorType": "user",
      "label": "Grace"
    }
  }
}
```

### Use backup creation and source read permissions to rename an enabled schedule


Request:

```http
PATCH /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graph-backup-schedules/gbs_0d7a8f617b7c4c45970db31f19d2ef2b HTTP/1.1
Content-Type: application/json
Leyline-Expected-Revision: 1

{
  "clientToken": "update-UpdateGraphBackupSchedule-example",
  "name": "people-archive"
}
```

Error response:

```http
HTTP/1.1 403
Content-Type: application/json
X-Crucible-Error: AccessDeniedException

{
  "__type": "AccessDeniedException",
  "message": "the credentials presented do not permit this call"
}
```

### Retry after the request budget is available


Request:

```http
PATCH /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graph-backup-schedules/gbs_0d7a8f617b7c4c45970db31f19d2ef2b HTTP/1.1
Content-Type: application/json
Leyline-Expected-Revision: 1

{
  "clientToken": "update-UpdateGraphBackupSchedule-example",
  "name": "people-archive"
}
```

Error response:

```http
HTTP/1.1 429
Content-Type: application/json
Retry-After: 1
X-Crucible-Error: ThrottlingException

{
  "__type": "ThrottlingException",
  "message": "request rate limit exceeded; retry after the indicated delay",
  "quotaCode": "user.requestRate"
}
```

### Reinstate the organization before making this change


Request:

```http
PATCH /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graph-backup-schedules/gbs_0d7a8f617b7c4c45970db31f19d2ef2b HTTP/1.1
Content-Type: application/json
Leyline-Expected-Revision: 1

{
  "clientToken": "update-UpdateGraphBackupSchedule-example",
  "name": "people-archive"
}
```

Error response:

```http
HTTP/1.1 409
Content-Type: application/json
X-Crucible-Error: ConflictException

{
  "__type": "ConflictException",
  "message": "this organization is suspended, so this request is refused: reads and clean-up still work, and everything else works again once the organization is reinstated (an organization whose balance is spent is reinstated by adding credit)",
  "reason": "organizationSuspended",
  "resourceId": "o_01jc5x8m2q7r4t9v3w6y0z1a2b",
  "resourceType": "organization"
}
```

### Fetch the current revision before changing the resource


Request:

```http
PATCH /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graph-backup-schedules/gbs_0d7a8f617b7c4c45970db31f19d2ef2b HTTP/1.1
Content-Type: application/json
Leyline-Expected-Revision: 0

{
  "clientToken": "update-UpdateGraphBackupSchedule-example",
  "name": "people-archive"
}
```

Error response:

```http
HTTP/1.1 409
Content-Type: application/json
X-Crucible-Error: ConflictException

{
  "__type": "ConflictException",
  "message": "expectedRevision does not match the current revision",
  "reason": "versionMismatch"
}
```

### Check that the requested resource exists


Request:

```http
PATCH /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graph-backup-schedules/gbs_0d7a8f617b7c4c45970db31f19d2ef2b HTTP/1.1
Content-Type: application/json
Leyline-Expected-Revision: 1

{
  "clientToken": "update-UpdateGraphBackupSchedule-example",
  "name": "people-archive"
}
```

Error response:

```http
HTTP/1.1 404
Content-Type: application/json
X-Crucible-Error: ResourceNotFoundException

{
  "__type": "ResourceNotFoundException",
  "message": "no graphBackupSchedule `gbs_0d7a8f617b7c4c45970db31f19d2ef2b`",
  "resourceId": "gbs_0d7a8f617b7c4c45970db31f19d2ef2b",
  "resourceType": "graphBackupSchedule"
}
```

### Use a fresh token for different inputs


Request:

```http
PATCH /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graph-backup-schedules/gbs_0d7a8f617b7c4c45970db31f19d2ef2b HTTP/1.1
Content-Type: application/json
Leyline-Expected-Revision: 1

{
  "clientToken": "update-UpdateGraphBackupSchedule-example",
  "name": "people-archive"
}
```

Error response:

```http
HTTP/1.1 400
Content-Type: application/json
X-Crucible-Error: ValidationException

{
  "__type": "ValidationException",
  "message": "clientToken was already used with different parameters",
  "reason": "clientTokenMismatch"
}
```

### Supply a schedule change


Request:

```http
PATCH /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graph-backup-schedules/gbs_0d7a8f617b7c4c45970db31f19d2ef2b HTTP/1.1
Content-Type: application/json
Leyline-Expected-Revision: 1

{}
```

Error response:

```http
HTTP/1.1 400
Content-Type: application/json
X-Crucible-Error: ValidationException

{
  "__type": "ValidationException",
  "message": "supply at least one change",
  "reason": "fieldValidationFailed"
}
```

### The organization is at its copy\-region limit


Request:

```http
PATCH /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graph-backup-schedules/gbs_0d7a8f617b7c4c45970db31f19d2ef2b HTTP/1.1
Content-Type: application/json
Leyline-Expected-Revision: 1

{
  "additionalRegions": [
    "eu-west-1"
  ]
}
```

Error response:

```http
HTTP/1.1 402
Content-Type: application/json
X-Crucible-Error: ServiceQuotaExceededException

{
  "__type": "ServiceQuotaExceededException",
  "message": "the organization already copies backups to its limit of regions; use one of them, delete the schedules and backups that copy elsewhere, or request a quota increase",
  "quotaCode": "organization.distinctBackupCopyRegions",
  "resourceId": "o_01jc5x8m2q7r4t9v3w6y0z1a2b",
  "resourceType": "organization"
}
```
