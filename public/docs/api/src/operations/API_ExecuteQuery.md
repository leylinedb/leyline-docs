# ExecuteQuery

<p>Run a Cypher read or write against one graph.</p>
<p><strong>Writes.</strong> The default <code>synchronous</code> mode waits briefly for completion.
A write can still return <code>queued</code>: the request is admitted, not complete.
Poll <a href="../operations/API_GetWrite.md">GetWrite</a> for its outcome.
Set <code>executionMode</code> to <code>queued</code> to skip the wait. Writes are atomic.
Concurrent writes can commit in either order, regardless of acceptance
order. Wait for each dependent write to succeed before submitting the next.</p>
<p>A write returns no rows: a statement that changes data cannot have a
<code>RETURN</code> clause, and its response has empty <code>columns</code> and <code>rows</code>.</p>
<p>A write that was accepted, waited for and then rejected returns
<a href="../shapes/ValidationException.md">ValidationException</a> with its <code>writeId</code>. <a href="../operations/API_GetWrite.md">GetWrite</a> shows why, and the
units it was billed.</p>
<p>Keep the same <code>clientToken</code> and inputs when retrying a write. A retry of a
committed write reports the original generation with <code>replayed</code> true and
does not execute the statement again. A <a href="../shapes/ConflictException.md">ConflictException</a> with
<code>writeConflict</code> or <code>processingExhausted</code> is the exception: the write was
refused for good and its token is spent, so submit it again as a new write
with a new <code>clientToken</code>.</p>
<p><strong>Limits and retries.</strong> Synchronous writes share a per-graph request-rate
limit. <a href="../shapes/ThrottlingException.md">ThrottlingException</a> can include
<code>graph.syncWriteRequestRate</code>. Follow <code>Retry-After</code> and back off with
jitter. Queued writes are not subject to this limit.
<a href="../shapes/ConflictException.md">ConflictException</a> with <code>materializationPending</code> or <code>compactionPending</code>
means the graph needs to finish background maintenance before this write
can commit. Wait as directed and retry with the original token and inputs.</p>
<p>The request body is limited to 1 MiB. Keep synchronous changes within
8 MiB of encoded data and 1,000 touched nodes or relationships. Larger
changes can return <a href="../shapes/ValidationException.md">ValidationException</a> with <code>syncWriteTooLarge</code> before
committing. Use imports for bulk data.</p>
<p><strong>Read results.</strong> Use <code>LIMIT</code> to bound results. A response above 5 MiB
returns <a href="../shapes/ValidationException.md">ValidationException</a> with <code>responseTooLarge</code>. Use <code>keyset</code>
pagination for compatible ordered reads or <a href="../operations/API_CreateQueryJob.md">CreateQueryJob</a> for longer
reads. A query that exceeds its execution time or intermediate row limit
returns <code>queryTimeout</code> or <code>rowLimitExceeded</code>, and any write it proposed is
not applied.</p>
<p><strong>Explain.</strong> Start a statement with <code>EXPLAIN</code> to have it described instead
of run: no data changes, even for a write. The result's columns and text
are unstable diagnostics that can change at any time, so do not parse them.
A statement that parses but cannot be planned can return a successful
response whose rows say why.</p>
<p><strong>Stopping.</strong> A synchronous request has no server-side cancellation. If
you close the connection or abort the request, you stop waiting for the
response: execution may continue, work it does is still metered, and a
write it admitted can still commit and is not rolled back. Retry a write
with the same <code>clientToken</code> to learn its outcome. To be able to stop work,
submit it with <a href="../operations/API_CreateQueryJob.md">CreateQueryJob</a> and stop it with <a href="../operations/API_CancelQueryJob.md">CancelQueryJob</a>.</p>
<p><strong>Parameters.</strong> Use <code>parameters</code> for values instead of inserting them into
query text. Each value is a <a href="../shapes/ResultValue.md">ResultValue</a>, the form a result row uses: an
object with one member named for its kind, such as <code>{"integer": 10}</code>,
<code>{"float": 10.0}</code>, <code>{"string": "Ada"}</code>, <code>{"boolean": true}</code> or
<code>{"list": [{"integer": 1}, null]}</code>. A null is a bare <code>null</code>. A value
without that form, such as a plain number or string, or a number outside
its kind's range, returns <a href="../shapes/ValidationException.md">ValidationException</a> with <code>cannotParse</code>. A node,
relationship or path, also inside a list, returns <a href="../shapes/ValidationException.md">ValidationException</a>
with <code>fieldValidationFailed</code>. A refused statement is not executed or queued.</p>
<p><strong>Differences from openCypher.</strong></p>
<ul>
<li>A variable-length relationship, such as <code>-[:follows*1..3]-&gt;</code>, returns at
most one row for each node it reaches from its start node, not one row for
each path. <code>count(*)</code> therefore does not count paths. A relationship or
path variable that it binds holds one of the shortest matching walks.</li>
<li><code>toString</code> of a float writes no fraction for a whole number
(<code>toString(1.0)</code> is <code>"1"</code>) and does not use exponent notation.</li>
<li><code>ceil</code>, <code>floor</code> and <code>round</code> of an integer return that integer, not a
float, so dividing the result by an integer is integer division.</li>
<li>Column names without <code>AS</code> are derived as <a href="../shapes/ColumnList.md">ColumnList</a> describes.</li>
</ul>
<p><strong>String literals.</strong> Quote a literal with <code>'</code> or <code>"</code>. A backslash starts an
escape: <code>\\</code>, <code>\'</code>, <code>\"</code>, <code>\b</code>, <code>\f</code>, <code>\n</code>, <code>\r</code> and <code>\t</code> (the letters in
either case), <code>\uXXXX</code> (four hexadecimal digits) and <code>\UXXXXXXXX</code> (eight).
Two <code>\u</code> escapes that form a UTF-16 surrogate pair write one character. Any
other backslash sequence, and a lone surrogate, refuses the statement with
<a href="../shapes/ValidationException.md">ValidationException</a>; write <code>\\</code> for a backslash. A parameter value is
taken as it is.</p>
<p><strong>Arithmetic.</strong> An integer result outside the signed 64-bit range, a
division or remainder by zero, and a float result that is not finite
(overflow or an invalid operation) refuse the statement with
<a href="../shapes/ValidationException.md">ValidationException</a>. Nothing is applied: a write whose expression
refuses changes no data. <code>toFloat</code> of text that is not a finite number
returns null.</p>
<p><strong>Constraints.</strong> A write that creates a node under a key another node
already holds, renames a node onto a key another node holds, or deletes a
node that still has relationships returns <a href="../shapes/ConflictException.md">ConflictException</a> with
<code>keyAlreadyExists</code> or <code>nodeHasRelationships</code>. Nothing is applied. Choose
another key, use <code>MERGE</code> to match existing nodes (for example when adding
a relationship to an existing endpoint), or delete the relationships first
(<code>DETACH DELETE</code> does both in one statement).</p>

Protocol: <code>crucibleJson</code>.

## Authentication

- Bearer token (<code>crucible.api#httpBearerAuth</code>): send <code>Authorization: Bearer &lt;token&gt;</code>.

## Authorization

<p>A permission internal to the service: granted by <code>graphAdmin</code>, <code>graphWriter</code> or <code>graphReader</code> at <code>allGraphs</code> or <code>graph</code>.</p>

<p>A permission internal to the service, checked by the service: granted by <code>graphAdmin</code> or <code>graphWriter</code> at <code>allGraphs</code> or <code>graph</code>.</p>

## Request syntax

```http
POST /v1/organizations/{organizationId}/graphs/{graphId}/query HTTP/1.1
Content-Type: application/json
Authorization: Bearer {token}
Leyline-Version: 2026-12-15
```

<code>Leyline-Version</code> names the release this page describes. A request without it is refused with HTTP 400, except for a sender-signed operation, which is served at the current release.

### Request parameters

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>path: organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>graphId</code> | <code>path: graphId</code> | [GraphId](../shapes/GraphId.md) | Yes | — | length: <code>{&quot;max&quot;:36,&quot;min&quot;:28}</code>; pattern: <code>&quot;^g_[0-9a-hjkmnp-tv-z]{26}(_([a-z]{3}-)?[a-z]{3})?$&quot;</code> | <p>The service-assigned graph identifier.</p>  |

### Request body

```json
{
  "query": "<string>",
  "parameters": "<map>",
  "readView": "<union>",
  "executionMode": "<enum>",
  "paginationMode": "<enum>",
  "nextToken": "<string>",
  "clientToken": "<string>",
  "pageSize": "<integer>"
}
```

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>query</code> | <code>body: query</code> | [QueryStatement](../shapes/QueryStatement.md) | Yes | — | length: <code>{&quot;max&quot;:10000,&quot;min&quot;:1}</code> | <p>The Cypher statement to run.</p> <p>A statement outside the supported subset is refused at parse time with <a href="../shapes/ValidationException.md">ValidationException</a> rather than approximated.</p>  |
| <code>parameters</code> | <code>body: parameters</code> | [QueryParameters](../shapes/QueryParameters.md) | No | — | length: <code>{&quot;max&quot;:100,&quot;min&quot;:null}</code> | <p>Values for the <code>$name</code> placeholders in the statement.</p>  |
| <code>readView</code> | <code>body: readView</code> | [GraphReadView](../shapes/GraphReadView.md) | No | — | — | <p>The committed state to read. Historical selections and minimum generation bounds are available only for reads. Writes use <code>latest</code>.</p>  |
| <code>executionMode</code> | <code>body: executionMode</code> | [QueryExecutionMode](../shapes/QueryExecutionMode.md) | No | — | — | <p>Whether to wait briefly for a write to complete. Defaults to <code>synchronous</code>. A write can return <code>queued</code> even in synchronous mode. Reads must use <code>synchronous</code>.</p>  |
| <code>paginationMode</code> | <code>body: paginationMode</code> | [QueryPaginationMode](../shapes/QueryPaginationMode.md) | No | — | — | <p>Request cursor-based pagination for an indexed node read or a single-hop read anchored by a node's <code>{key: ...}</code>.</p> <p><code>LIMIT</code>, when present, caps the total rows across all pages. <code>pageSize</code> sets the maximum rows per page. Keyset reads require no <code>SKIP</code>. Node reads order by one to four stored properties. A single-hop read without <code>ORDER BY</code> pages in snapshot storage order across all matching relationship types. A directed hop of one named type can also order by one stored property of its neighbor.</p> <p>A property order requires a ready index scoped to a label required by the ordered node pattern, with the exact order and directions for multiple properties. A neighbor index also requires tuple seek metadata. Null and missing values sort last ascending and first descending. Use <code>IS NOT NULL</code> to exclude them. Unsupported queries return a validation error. A single-hop page can be short or empty while <code>nextToken</code> is present. Continue until the token is absent.</p>  |
| <code>nextToken</code> | <code>body: nextToken</code> | [NextToken](../shapes/NextToken.md) | No | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9_.-]+$&quot;</code> | <p>Continue a <code>keyset</code> query. Repeat the same query, parameters, <code>readView</code>, and <code>paginationMode</code>.</p> <p>The token keeps subsequent pages on the original committed snapshot, even if the graph changes. It expires 15 minutes after the first page; fetching another page does not extend it. Start a new query after expiry.</p> <p>A token continues only the query, graph and principal it was issued for. An altered token, or one presented for another of these, is refused with <a href="../shapes/ValidationException.md">ValidationException</a> and reason <code>invalidToken</code>, naming <code>nextToken</code>. A value outside the length or characters of a token is refused first, as any member outside its constraints is. API keys of one service account are one principal.</p>  |
| <code>clientToken</code> | <code>body: clientToken</code> | [ClientToken](../shapes/ClientToken.md) | No | — | length: <code>{&quot;max&quot;:128,&quot;min&quot;:8}</code>; pattern: <code>&quot;^[A-Za-z0-9._-]+$&quot;</code> | <p>Required for every statement that mutates the graph; a missing token is refused before execution with clientTokenRequired. Ignored for reads. Generated clients populate it when omitted, so it stays optional in the input model.</p> <p>Keep the same token and inputs when retrying a lost response, concurrentModification or writeOutcomeUnknown. Retry protection is guaranteed for at least eight hours; a token may remain recognized longer, so always choose a new token for a new logical write. A different request under the token is refused with clientTokenMismatch. A retry of a committed write returns its original generation with replayed true and does not execute the statement again.</p> <p>A write refused with writeConflict or processingExhausted was not applied and its token is spent: a retry under that token cannot succeed, so submit the write again with a new token.</p>  |
| <code>pageSize</code> | <code>body: pageSize</code> | [QueryPageSize](../shapes/QueryPageSize.md) | No | — | range: <code>{&quot;max&quot;:100,&quot;min&quot;:1}</code> | <p>The maximum rows in one <code>keyset</code> page, from 1 to 100. Defaults to 100. Requires paginationMode <code>keyset</code>; otherwise returns ValidationException with fieldValidationFailed naming pageSize. LIMIT caps the total across all pages; omit LIMIT to page to the end.</p>  |

## Response syntax

```http
HTTP/1.1 200
Content-Type: application/json
```

### Response body

```json
{
  "readView": "<structure>",
  "columns": "<list>",
  "rows": "<list>",
  "stats": "<structure>",
  "executionMode": "<enum>",
  "nextToken": "<string>",
  "writeId": "<string>",
  "replayed": "<boolean>",
  "generation": "<long>"
}
```

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>readView</code> | <code>body: readView</code> | [ResolvedGraphReadView](../shapes/ResolvedGraphReadView.md) | No | — | — | <p>The exact committed state selected for a read. Pass its <code>generation</code> back to read the same state while it remains retained. Absent for writes and when history metadata is unavailable.</p>  |
| <code>columns</code> | <code>body: columns</code> | [ColumnList](../shapes/ColumnList.md) | Yes | — | length: <code>{&quot;max&quot;:1000,&quot;min&quot;:0}</code> | <p>Column names, in the order the statement returned them.</p>  |
| <code>rows</code> | <code>body: rows</code> | [RowList](../shapes/RowList.md) | Yes | — | length: <code>{&quot;max&quot;:2000000,&quot;min&quot;:null}</code> | <p>One entry per result row. Each row is an array of result values lined up with <code>columns</code>. A value is a one-key object named for its kind: <code>boolean</code>, <code>string</code>, <code>integer</code>, <code>float</code>, <code>list</code>, <code>node</code>, <code>relationship</code> or <code>path</code>. A null is a bare JSON <code>null</code>. A later API version can add a kind: keep a value whose kind you do not know.</p>  |
| <code>stats</code> | <code>body: stats</code> | [QueryStats](../shapes/QueryStats.md) | No | — | — | <p>What this query cost and how long it took, when measured.</p> <p>A write that this request submitted, waited for and saw commit reports the read units it was billed and its execution time. Absent for a write answered <code>queued</code>, for a replay, and when the write's usage was not recorded: an absent <code>stats</code> on a write means this answer reports no read units. <a href="../operations/API_GetWrite.md">GetWrite</a> reports the <code>readUnits</code> and <code>writeUnits</code> of a queued write.</p>  |
| <code>executionMode</code> | <code>body: executionMode</code> | [QueryExecutionMode](../shapes/QueryExecutionMode.md) | Yes | — | — | <p>How the statement was handled. <code>queued</code> means it was accepted; use GetWrite for its current outcome.</p>  |
| <code>nextToken</code> | <code>body: nextToken</code> | [NextToken](../shapes/NextToken.md) | No | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9_.-]+$&quot;</code> | <p>Continue after the candidates examined for this page.</p> <p>Present only for a <code>keyset</code> request when more candidates may remain at the pinned generation and <code>LIMIT</code> has not been reached.</p>  |
| <code>writeId</code> | <code>body: writeId</code> | [WriteId](../shapes/WriteId.md) | No | — | length: <code>{&quot;max&quot;:128,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9][A-Za-z0-9_-]*$&quot;</code> | <p>The identifier of an accepted queued write. Poll <a href="../operations/API_GetWrite.md">GetWrite</a> for its outcome. Retries with the same <code>clientToken</code> preserve this identifier for at least eight hours; recognition can last longer. Use a new token for each new logical write. Absent for reads and writes that complete without a queued-write identifier.</p>  |
| <code>replayed</code> | <code>body: replayed</code> | [Replayed](../shapes/Replayed.md) | No | — | — | <p>True when this request was a duplicate: the response repeats the committed outcome of an earlier request with the same token, and the statement was not executed again. This includes a retry that waits while the earlier request's queued write commits. False for the first request under a token whose write committed before the response, however it was committed. Absent for reads and a write whose outcome is still queued.</p>  |
| <code>generation</code> | <code>body: generation</code> | [GraphGeneration](../shapes/GraphGeneration.md) | No | — | range: <code>{&quot;max&quot;:9007199254740991,&quot;min&quot;:0}</code> | <p>The generation read or committed by this statement.</p> <p>Two responses reporting the same generation saw the same data. Pass it back as <code>readView.atLeastGeneration</code> on a later query to read your own writes. Absent for a queued write; use GetWrite to retrieve its outcome.</p>  |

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

### Read with a parameter


Request:

```http
POST /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graphs/g_01jc5xf6g7h8j9k0m1n2p3q4r5_iad/query HTTP/1.1
Content-Type: application/json

{
  "parameters": {
    "title": {
      "string": "The Matrix"
    }
  },
  "query": "MATCH (p:Person)-[r:ACTED_IN]->(m:Movie {title: $title}) RETURN p.name AS actor, r.roles AS role ORDER BY actor LIMIT 10"
}
```

Response:

```http
HTTP/1.1 200
Content-Type: application/json

{
  "columns": [
    "actor",
    "role"
  ],
  "executionMode": "synchronous",
  "generation": 1,
  "readView": {
    "committedAt": "2026-10-16T09:31:02.418Z",
    "generation": 1,
    "historyId": "h_01jc5xg8h9j0k1m2n3p4q5r6s7"
  },
  "rows": [
    [
      {
        "string": "Carrie-Anne Moss"
      },
      {
        "string": "Trinity"
      }
    ],
    [
      {
        "string": "Hugo Weaving"
      },
      {
        "string": "Agent Smith"
      }
    ],
    [
      {
        "string": "Keanu Reeves"
      },
      {
        "string": "Neo"
      }
    ],
    [
      {
        "string": "Laurence Fishburne"
      },
      {
        "string": "Morpheus"
      }
    ]
  ],
  "stats": {
    "cold": false,
    "executionTimeMicroseconds": 1840,
    "graphOpenTimeMicroseconds": 0,
    "readUnits": 3
  }
}
```

### Queue a write


Request:

```http
POST /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graphs/g_01jc5xa3b4c5d6e7f8g9h0jkmn_iad/query HTTP/1.1
Content-Type: application/json

{
  "clientToken": "open-acct-20931",
  "executionMode": "queued",
  "parameters": {
    "accountId": {
      "string": "acct-20931"
    },
    "openedAt": {
      "string": "2026-10-16"
    }
  },
  "query": "CREATE (:Account {accountId: $accountId, openedAt: $openedAt})"
}
```

Response:

```http
HTTP/1.1 200
Content-Type: application/json

{
  "columns": [],
  "executionMode": "queued",
  "rows": [],
  "writeId": "00001792143912204000-9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08"
}
```

### A graph that is not there


Request:

```http
POST /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graphs/g_01jc5xc9d0e1f2g3h4j5k6m7n8_iad/query HTTP/1.1
Content-Type: application/json

{
  "query": "MATCH (n) RETURN count(*) AS nodes"
}
```

Error response:

```http
HTTP/1.1 404
Content-Type: application/json
X-Crucible-Error: ResourceNotFoundException

{
  "__type": "ResourceNotFoundException",
  "message": "no graph `g_01jc5xc9d0e1f2g3h4j5k6m7n8_iad`",
  "resourceId": "g_01jc5xc9d0e1f2g3h4j5k6m7n8_iad",
  "resourceType": "graph"
}
```

### The organization is suspended


Request:

```http
POST /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graphs/g_01jc5xa3b4c5d6e7f8g9h0jkmn_iad/query HTTP/1.1
Content-Type: application/json

{
  "query": "MATCH (a:Account) RETURN count(a) AS accounts"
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

### Read a final keyset page


Request:

```http
POST /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graphs/g_01jc5xa3b4c5d6e7f8g9h0jkmn_iad/query HTTP/1.1
Content-Type: application/json

{
  "pageSize": 2,
  "paginationMode": "keyset",
  "query": "MATCH (p:Person) RETURN p.name AS name ORDER BY p.name"
}
```

Response:

```http
HTTP/1.1 200
Content-Type: application/json

{
  "columns": [
    "name"
  ],
  "executionMode": "synchronous",
  "generation": 7,
  "readView": {
    "committedAt": "2026-10-16T09:30:00Z",
    "generation": 7,
    "historyId": "h_01jc5xb7c8d9e0f1g2h3j4k5m6"
  },
  "rows": [
    [
      {
        "string": "Alice"
      }
    ],
    [
      {
        "string": "Bob"
      }
    ]
  ],
  "stats": {
    "cold": false,
    "executionTimeMicroseconds": 1200,
    "graphOpenTimeMicroseconds": 0,
    "readUnits": 1
  }
}
```

### Request the permission for this operation


Request:

```http
POST /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graphs/g_01jc5xa3b4c5d6e7f8g9h0jkmn_iad/query HTTP/1.1
Content-Type: application/json

{
  "query": "MATCH (p:Person) RETURN p.name AS name ORDER BY name"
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

### Back off when the API key request budget is exhausted


Request:

```http
POST /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graphs/g_01jc5xa3b4c5d6e7f8g9h0jkmn_iad/query HTTP/1.1
Content-Type: application/json

{
  "query": "MATCH (p:Person) RETURN p.name AS name ORDER BY name"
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
  "quotaCode": "apiKey.requestRate"
}
```

### Retry after the selected commit settles


Request:

```http
POST /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graphs/g_01jc5xa3b4c5d6e7f8g9h0jkmn_iad/query HTTP/1.1
Content-Type: application/json

{
  "query": "MATCH (p:Person) RETURN p.name AS name ORDER BY name",
  "readView": {
    "timestamp": "2026-10-16T09:30:00Z"
  }
}
```

Error response:

```http
HTTP/1.1 409
Content-Type: application/json
Retry-After: 2
X-Crucible-Error: ConflictException

{
  "__type": "ConflictException",
  "message": "the requested snapshot is not yet durably archived",
  "reason": "historyCommitPending",
  "resourceType": "graphHistory"
}
```

### Use the original inputs with a token from an earlier request


Request:

```http
POST /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graphs/g_01jc5xa3b4c5d6e7f8g9h0jkmn_iad/query HTTP/1.1
Content-Type: application/json

{
  "clientToken": "write-people-example",
  "query": "CREATE (:Person {name: 'Alice'})"
}
```

Error response:

```http
HTTP/1.1 400
Content-Type: application/json
X-Crucible-Error: ValidationException

{
  "__type": "ValidationException",
  "message": "clientToken already identifies a different write",
  "reason": "clientTokenMismatch"
}
```

### Add credit before executing the query again


Request:

```http
POST /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graphs/g_01jc5xa3b4c5d6e7f8g9h0jkmn_iad/query HTTP/1.1
Content-Type: application/json

{
  "query": "MATCH (p:Person) RETURN p.name AS name ORDER BY name"
}
```

Error response:

```http
HTTP/1.1 402
Content-Type: application/json
X-Crucible-Error: ServiceQuotaExceededException

{
  "__type": "ServiceQuotaExceededException",
  "message": "this organization has no balance left to spend; add credit (GetBalance shows where it stands)",
  "quotaCode": "organization.balance"
}
```
