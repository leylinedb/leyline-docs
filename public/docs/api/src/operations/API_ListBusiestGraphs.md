# ListBusiestGraphs

<p>List the graphs of an organization that carried the most traffic over a
window, busiest first, wherever each graph is homed.</p>
<p>Omitting the time range covers the last 24 hours. The window asked for
may span up to 7 days of five-minute periods; it is then widened to whole
periods, which can add up to one period at each end. Each graph is
returned with its own traffic over the window. Graphs that were deleted
still count for the periods they were active in.</p>

Protocol: <code>crucibleJson</code>.

## Authentication

- Bearer token (<code>crucible.api#httpBearerAuth</code>): send <code>Authorization: Bearer &lt;token&gt;</code>.

## Authorization

<p>Granted by <code>owner</code> or <code>usageViewer</code> at <code>organization</code>.</p>

## Request syntax

```http
GET /v1/organizations/{organizationId}/metrics/graphs?startsAfter={startsAfter}&startsBefore={startsBefore}&sortBy={sortBy}&maxResults={maxResults} HTTP/1.1
Authorization: Bearer {token}
Leyline-Version: 2026-09-04
```

<code>Leyline-Version</code> names the release this page describes. A request without it is refused with HTTP 400, except for a sender-signed operation, which is served at the current release.

### Request parameters

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>path: organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization whose resources this request addresses.</p>  |
| <code>startsAfter</code> | <code>query: startsAfter</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>Only periods starting at or after this instant. Inclusive.</p> <p>Defaults to 24 hours before <code>startsBefore</code>.</p>  |
| <code>startsBefore</code> | <code>query: startsBefore</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>Only periods starting strictly before this instant. Exclusive.</p> <p>Defaults to now.</p>  |
| <code>sortBy</code> | <code>query: sortBy</code> | [BusiestGraphSortKey](../shapes/BusiestGraphSortKey.md) | No | — | — | <p>What to rank the graphs by. Defaults to <code>readUnits</code>.</p>  |
| <code>maxResults</code> | <code>query: maxResults</code> | [BusiestGraphMaxResults](../shapes/BusiestGraphMaxResults.md) | No | — | range: <code>{&quot;max&quot;:25,&quot;min&quot;:1}</code> | <p>The most graphs to return. Defaults to 10.</p>  |

## Response syntax

```http
HTTP/1.1 200
Content-Type: application/json
```

### Response body

```json
{
  "startsAfter": "<timestamp>",
  "startsBefore": "<timestamp>",
  "completeBefore": "<timestamp>",
  "graphs": "<list>",
  "rankingExact": "<boolean>"
}
```

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>startsAfter</code> | <code>body: startsAfter</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>The inclusive start of the reported time window, widened to a whole period.</p>  |
| <code>startsBefore</code> | <code>body: startsBefore</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>The exclusive end of the reported time window.</p>  |
| <code>completeBefore</code> | <code>body: completeBefore</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>Periods starting before this instant are final in normal operation: they have received all of their traffic. A delivery delayed by a fault can still add to one afterwards.</p>  |
| <code>graphs</code> | <code>body: graphs</code> | [BusiestGraphList](../shapes/BusiestGraphList.md) | Yes | — | length: <code>{&quot;max&quot;:25,&quot;min&quot;:null}</code> | <p>The busiest graphs, busiest first by <code>sortBy</code>; ties are ordered by graph id. At most <code>maxResults</code>.</p>  |
| <code>rankingExact</code> | <code>body: rankingExact</code> | [RankingExact](../shapes/RankingExact.md) | Yes | — | — | <p>Whether <code>graphs</code> is certainly the organization's true ranking. It is false when, in some period of the window, the organization had more active graphs than are ranked: the figures of the graphs returned are still exact, but a graph whose traffic was spread thinly over many periods can be missing.</p>  |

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

## Examples

### Read an interval with no recorded graph traffic


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/metrics/graphs?startsAfter=2026-11-18T09%3A00%3A00Z&startsBefore=2026-11-18T09%3A05%3A00Z&sortBy=readUnits&maxResults=10 HTTP/1.1
```

Response:

```http
HTTP/1.1 200
Content-Type: application/json

{
  "completeBefore": "2026-11-18T09:20:00Z",
  "graphs": [],
  "rankingExact": true,
  "startsAfter": "2026-11-18T09:00:00Z",
  "startsBefore": "2026-11-18T09:05:00Z"
}
```

### Use credentials permitted to call this operation


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/metrics/graphs?startsAfter=2026-11-18T09%3A00%3A00Z&startsBefore=2026-11-18T09%3A05%3A00Z&sortBy=readUnits&maxResults=10 HTTP/1.1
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
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/metrics/graphs?startsAfter=2026-11-18T09%3A00%3A00Z&startsBefore=2026-11-18T09%3A05%3A00Z&sortBy=readUnits&maxResults=10 HTTP/1.1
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

### Choose an interval whose start precedes its end


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/metrics/graphs?startsAfter=2026-11-18T09%3A05%3A00Z&startsBefore=2026-11-18T09%3A05%3A00Z&sortBy=readUnits&maxResults=10 HTTP/1.1
```

Error response:

```http
HTTP/1.1 400
Content-Type: application/json
X-Crucible-Error: ValidationException

{
  "__type": "ValidationException",
  "fieldList": [
    {
      "message": "must be earlier than startsBefore",
      "name": "startsAfter"
    }
  ],
  "message": "must be earlier than startsBefore",
  "reason": "fieldValidationFailed"
}
```
