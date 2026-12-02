# GetAuditSearch

<p>Read audit-search state, its effective range and, once successful, one
page of events with the exact total and the requested timeline.
Poll while running; after success, continue pages with nextToken until
it is absent. A structurally malformed result fails the whole response.</p>
<p>The default page size is 100 results.
Events are ordered newest first by occurrence time, then by identifier descending.</p>

Protocol: <code>crucibleJson</code>.

## Authentication

- Bearer token (<code>crucible.api#httpBearerAuth</code>): send <code>Authorization: Bearer &lt;token&gt;</code>.

## Authorization

<p>Granted by <code>owner</code>, <code>auditViewer</code> or <code>auditAdmin</code> at <code>organization</code>.</p>

## Request syntax

```http
GET /v1/organizations/{organizationId}/audit/searches/{auditSearchId}?nextToken={nextToken}&maxResults={maxResults} HTTP/1.1
Authorization: Bearer {token}
Leyline-Version: 2026-09-04
```

<code>Leyline-Version</code> names the release this page describes. A request without it is refused with HTTP 400, except for a sender-signed operation, which is served at the current release.

### Request parameters

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>path: organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>auditSearchId</code> | <code>path: auditSearchId</code> | [AuditSearchId](../shapes/AuditSearchId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^s_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The identifier returned when the search was started.</p>  |
| <code>nextToken</code> | <code>query: nextToken</code> | [NextToken](../shapes/NextToken.md) | No | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9_.-]+$&quot;</code> | <p>The token from the previous response. Keep other filters unchanged. Omit it to start from the first page.</p>  |
| <code>maxResults</code> | <code>query: maxResults</code> | [MaxResults](../shapes/MaxResults.md) | No | — | range: <code>{&quot;max&quot;:100,&quot;min&quot;:1}</code> | <p>The maximum number of results to return on this page.</p>  |

## Response syntax

```http
HTTP/1.1 200
Content-Type: application/json
Retry-After: {retryAfterSeconds}
```

### Response parameters

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>retryAfterSeconds</code> | <code>headers: Retry-After</code> | [RetryAfterSeconds](../shapes/RetryAfterSeconds.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:1}</code> | <p>Suggested polling delay, in whole seconds. Absent once the work is terminal.</p>  |

### Response body

```json
{
  "search": "<structure>",
  "events": "<list>",
  "totalMatches": "<long>",
  "bucketSizeSeconds": "<integer>",
  "buckets": "<list>",
  "nextToken": "<string>"
}
```

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>search</code> | <code>body: search</code> | [AuditSearchData](../shapes/AuditSearchData.md) | Yes | — | — | <p>The audit search's current state and expiration.</p>  |
| <code>events</code> | <code>body: events</code> | [AuditEventList](../shapes/AuditEventList.md) | Yes | — | length: <code>{&quot;max&quot;:100,&quot;min&quot;:null}</code> | <p>Audit events returned on this page.</p>  |
| <code>totalMatches</code> | <code>body: totalMatches</code> | [Count](../shapes/Count.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Exact number of matching events. Present once the search succeeds, except for a search whose stored results predate the current result format, which omits it.</p>  |
| <code>bucketSizeSeconds</code> | <code>body: bucketSizeSeconds</code> | [AuditBucketSizeSeconds](../shapes/AuditBucketSizeSeconds.md) | No | — | range: <code>{&quot;max&quot;:604800,&quot;min&quot;:60}</code> | <p>The actual width used for <code>buckets</code>, when the search requested a timeline summary.</p>  |
| <code>buckets</code> | <code>body: buckets</code> | [AuditTimelineBucketList](../shapes/AuditTimelineBucketList.md) | No | — | length: <code>{&quot;max&quot;:500,&quot;min&quot;:null}</code> | <p>Filter-consistent timeline counts, present when requested and once the search succeeds.</p>  |
| <code>nextToken</code> | <code>body: nextToken</code> | [NextToken](../shapes/NextToken.md) | No | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9_.-]+$&quot;</code> | <p>Present when more results remain. Pass it into the next request; absent on the last page.</p>  |

## Errors

| Error | Code | HTTP status | Fault | Retryable | Description |
|---|---|---|---|---|---|
| [ResourceNotFoundException](../shapes/ResourceNotFoundException.md) | <code>ResourceNotFoundException</code> | 404 | client | No | <p>The request names something that does not exist.</p> <p>Also returned for something that exists but belongs to another organization: whether a thing exists is itself private to the organization that owns it.</p>  |
| [AccessDeniedException](../shapes/AccessDeniedException.md) | <code>AccessDeniedException</code> | 403 | client | No | <p>The request has no usable credentials, or the credentials do not permit this operation. Check the bearer token and the caller's role bindings.</p>  |
| [InternalServerException](../shapes/InternalServerException.md) | <code>InternalServerException</code> | 500 | server | Yes | <p>Leyline could not complete or confirm the request. A change might already have taken effect.</p> <p>Retry reads after any <code>Retry-After</code> delay. For a change with a <code>clientToken</code>, preserve the original token and inputs. For other changes, check current state and follow the operation's retry guidance. Include <code>requestId</code> when contacting support.</p>  |
| [ThrottlingException](../shapes/ThrottlingException.md) | <code>ThrottlingException</code> | 429 | client | Yes (throttling) | <p>The request exceeded a temporary rate or concurrency limit, or service capacity is temporarily unavailable.</p> <p>Follow <code>retryAfterSeconds</code> when present and retry with jittered backoff. For writes, preserve the original <code>clientToken</code> and inputs. <code>quotaCode</code> identifies a limit when available; it can be absent.</p>  |
| [ValidationException](../shapes/ValidationException.md) | <code>ValidationException</code> | 400 | client | No | <p>Something about the request itself is wrong, and repeating it unchanged will fail the same way.</p> <p><code>reason</code> says which kind of problem it was, and <code>fieldList</code> names the offending input where one field is to blame. A query that does not parse arrives here too: a syntax error is a problem with the request, not with the graph.</p>  |

An error response names its code in the <code>X-Crucible-Error</code> header and in its JSON body.

## Idempotency and retries

Readonly: true. Idempotent: false.

## Pagination

| Role | Member path |
|---|---|
| inputToken | <code>nextToken</code> |
| outputToken | <code>nextToken</code> |
| items | <code>events</code> |
| pageSize | <code>maxResults</code> |

Follow the output token until absent or empty; reject repeated tokens.

## Examples

### Poll an audit search that is still running


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/audit/searches/s_01jc5xe2f3g4h5j6k7m8n9p0q1?maxResults=100 HTTP/1.1
```

Response:

```http
HTTP/1.1 200
Content-Type: application/json
Retry-After: 2

{
  "events": [],
  "search": {
    "createdAt": "2026-11-18T09:30:00Z",
    "deadlineAt": "2026-11-18T09:35:00Z",
    "expiresAt": "2026-11-18T17:30:00Z",
    "id": "s_01jc5xe2f3g4h5j6k7m8n9p0q1",
    "occurredAfter": "2026-11-18T09:00:00Z",
    "occurredBefore": "2026-11-18T09:05:00Z",
    "status": "running"
  }
}
```

### Use credentials permitted to call this operation


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/audit/searches/s_01jc5xe2f3g4h5j6k7m8n9p0q1?maxResults=100 HTTP/1.1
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
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/audit/searches/s_01jc5xe2f3g4h5j6k7m8n9p0q1?maxResults=100 HTTP/1.1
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

### Check that the requested resource exists


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/audit/searches/s_01jc5xe2f3g4h5j6k7m8n9p0q1?maxResults=100 HTTP/1.1
```

Error response:

```http
HTTP/1.1 404
Content-Type: application/json
X-Crucible-Error: ResourceNotFoundException

{
  "__type": "ResourceNotFoundException",
  "message": "no auditSearch `s_01jc5xe2f3g4h5j6k7m8n9p0q1`",
  "resourceId": "s_01jc5xe2f3g4h5j6k7m8n9p0q1",
  "resourceType": "auditSearch"
}
```

### Restart paging when the continuation token is invalid


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/audit/searches/s_01jc5xe2f3g4h5j6k7m8n9p0q1?nextToken=invalid-example-token&maxResults=100 HTTP/1.1
```

Error response:

```http
HTTP/1.1 400
Content-Type: application/json
X-Crucible-Error: ValidationException

{
  "__type": "ValidationException",
  "message": "the pagination token is malformed or has expired",
  "reason": "invalidToken"
}
```
