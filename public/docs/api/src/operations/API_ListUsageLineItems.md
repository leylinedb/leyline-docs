# ListUsageLineItems

<p>List the individual charges behind a month's usage, one per graph per day.</p>
<p>Lines include usage from every serving region. Their costs allocate each
organization-wide day, so an unfiltered month sums to the total from <a href="../operations/API_GetUsage.md">GetUsage</a>.
Replica storage and transfer usage before December 2026 use the control home's
published figure. From that month onward, they sum every destination region.
If any home is unavailable, the request fails with <a href="../shapes/ServiceUnavailableException.md">ServiceUnavailableException</a>;
no partial page is returned. The same holds, with reason <code>usageIncomplete</code>,
for a page that includes usage of a day whose organization-wide total is not
written yet.
A settled day's quantity does not change. Each line is priced at the rates
in effect on its day. Cost is not an invoice.</p>
<p>The default page size is 100 results.
Lines are ordered by date ascending; the order within a day is unspecified.</p>

Protocol: <code>crucibleJson</code>.

## Authentication

- Bearer token (<code>crucible.api#httpBearerAuth</code>): send <code>Authorization: Bearer &lt;token&gt;</code>.

## Authorization

<p>Granted by <code>owner</code> or <code>usageViewer</code> at <code>organization</code>.</p>

## Request syntax

```http
GET /v1/organizations/{organizationId}/usage/line-items?month={month}&graphId={graphId}&nextToken={nextToken}&maxResults={maxResults} HTTP/1.1
Authorization: Bearer {token}
Leyline-Version: 2026-09-04
```

<code>Leyline-Version</code> names the release this page describes. A request without it is refused with HTTP 400, except for a sender-signed operation, which is served at the current release.

### Request parameters

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>path: organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization whose resources this request addresses.</p>  |
| <code>month</code> | <code>query: month</code> | [Month](../shapes/Month.md) | No | — | length: <code>{&quot;max&quot;:7,&quot;min&quot;:7}</code>; pattern: <code>&quot;^[0-9]{4}-(0[1-9]&#124;1[0-2])$&quot;</code> | <p>Which month to report. Defaults to the current one.</p>  |
| <code>graphId</code> | <code>query: graphId</code> | [GraphId](../shapes/GraphId.md) | No | — | length: <code>{&quot;max&quot;:36,&quot;min&quot;:28}</code>; pattern: <code>&quot;^g_[0-9a-hjkmnp-tv-z]{26}(_([a-z]{3}-)?[a-z]{3})?$&quot;</code> | <p>Only lines for this graph. Omit for every graph.</p>  |
| <code>nextToken</code> | <code>query: nextToken</code> | [NextToken](../shapes/NextToken.md) | No | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9_.-]+$&quot;</code> | <p>The token from the previous response. Keep other filters unchanged. Omit it to start from the first page.</p>  |
| <code>maxResults</code> | <code>query: maxResults</code> | [MaxResults](../shapes/MaxResults.md) | No | — | range: <code>{&quot;max&quot;:100,&quot;min&quot;:1}</code> | <p>Up to 100. Defaults to 100.</p>  |

## Response syntax

```http
HTTP/1.1 200
Content-Type: application/json
```

### Response body

```json
{
  "month": "<string>",
  "lineItems": "<list>",
  "nextToken": "<string>"
}
```

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>month</code> | <code>body: month</code> | [Month](../shapes/Month.md) | Yes | — | length: <code>{&quot;max&quot;:7,&quot;min&quot;:7}</code>; pattern: <code>&quot;^[0-9]{4}-(0[1-9]&#124;1[0-2])$&quot;</code> | <p>The month reported, echoed so that a defaulted request says what it defaulted to.</p>  |
| <code>lineItems</code> | <code>body: lineItems</code> | [UsageLineItemList](../shapes/UsageLineItemList.md) | Yes | — | length: <code>{&quot;max&quot;:100,&quot;min&quot;:null}</code> | <p>One entry per graph per day, oldest first.</p>  |
| <code>nextToken</code> | <code>body: nextToken</code> | [NextToken](../shapes/NextToken.md) | No | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9_.-]+$&quot;</code> | <p>Present when there are more results. Absent on the last page.</p>  |

## Errors

| Error | Code | HTTP status | Fault | Retryable | Description |
|---|---|---|---|---|---|
| [ServiceUnavailableException](../shapes/ServiceUnavailableException.md) | <code>ServiceUnavailableException</code> | 503 | server | Yes | <p>A home holding part of the answer did not respond in time. Nothing partial is returned. Retry the request after the <code>Retry-After</code> delay.</p>  |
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
| items | <code>lineItems</code> |
| pageSize | <code>maxResults</code> |

Follow the output token until absent or empty; reject repeated tokens.

## Examples

### Read an empty future month


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/usage/line-items?month=2099-01&maxResults=100 HTTP/1.1
```

Response:

```http
HTTP/1.1 200
Content-Type: application/json

{
  "lineItems": [],
  "month": "2099-01"
}
```

### Use credentials permitted to call this operation


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/usage/line-items?month=2099-01&maxResults=100 HTTP/1.1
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
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/usage/line-items?month=2099-01&maxResults=100 HTTP/1.1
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

### Restart paging when the continuation token is invalid


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/usage/line-items?month=2099-01&nextToken=invalid-example-token&maxResults=100 HTTP/1.1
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

### Retry when the unavailable home recovers


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/usage/line-items?month=2099-01&maxResults=100 HTTP/1.1
```

Error response:

```http
HTTP/1.1 503
Content-Type: application/json
Retry-After: 1
X-Crucible-Error: ServiceUnavailableException

{
  "__type": "ServiceUnavailableException",
  "message": "a home is unavailable; retry the request after the delay",
  "reason": "homeUnavailable"
}
```

### Retry once the day\'s usage is totalled


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/usage/line-items?month=2099-01&maxResults=100 HTTP/1.1
```

Error response:

```http
HTTP/1.1 503
Content-Type: application/json
Retry-After: 60
X-Crucible-Error: ServiceUnavailableException

{
  "__type": "ServiceUnavailableException",
  "message": "usage is still being totalled; retry the request after the delay",
  "reason": "usageIncomplete"
}
```
