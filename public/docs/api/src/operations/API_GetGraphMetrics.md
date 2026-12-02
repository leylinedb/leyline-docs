# GetGraphMetrics

<p>Get a graph's traffic over time: requests, units, errors, throttling and
latency, one entry per period.</p>
<p>Omitting the time range returns the last 24 hours. The window asked for
may span up to 7 days of five-minute periods or 90 days of hourly ones;
it is then widened to whole periods, which can add up to one period at
each end. Every period in it is returned, zero-filled where
there was no traffic; periods older than the resolution keeps are left
out. Periods at or after
<code>completeBefore</code> may still grow as more traffic is recorded.</p>
<p>The default page size is 2016 periods.
Periods are ordered by start time ascending.</p>

Protocol: <code>crucibleJson</code>.

## Authentication

- Bearer token (<code>crucible.api#httpBearerAuth</code>): send <code>Authorization: Bearer &lt;token&gt;</code>.

## Authorization

<p>Granted by <code>graphAdmin</code>, <code>graphWriter</code> or <code>graphReader</code> at <code>allGraphs</code> or <code>graph</code>.</p>

## Request syntax

```http
GET /v1/organizations/{organizationId}/graphs/{graphId}/metrics?startsAfter={startsAfter}&startsBefore={startsBefore}&periodSeconds={periodSeconds}&nextToken={nextToken}&maxResults={maxResults} HTTP/1.1
Authorization: Bearer {token}
Leyline-Version: 2026-09-04
```

<code>Leyline-Version</code> names the release this page describes. A request without it is refused with HTTP 400, except for a sender-signed operation, which is served at the current release.

### Request parameters

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>path: organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>graphId</code> | <code>path: graphId</code> | [GraphId](../shapes/GraphId.md) | Yes | — | length: <code>{&quot;max&quot;:36,&quot;min&quot;:28}</code>; pattern: <code>&quot;^g_[0-9a-hjkmnp-tv-z]{26}(_([a-z]{3}-)?[a-z]{3})?$&quot;</code> | <p>The service-assigned graph identifier.</p>  |
| <code>startsAfter</code> | <code>query: startsAfter</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>Only periods starting at or after this instant. Inclusive.</p> <p>Defaults to 24 hours before <code>startsBefore</code>.</p>  |
| <code>startsBefore</code> | <code>query: startsBefore</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>Only periods starting strictly before this instant. Exclusive, so adjacent windows neither overlap nor leave gaps.</p> <p>Defaults to now.</p>  |
| <code>periodSeconds</code> | <code>query: periodSeconds</code> | [MetricPeriodSeconds](../shapes/MetricPeriodSeconds.md) | No | — | range: <code>{&quot;max&quot;:3600,&quot;min&quot;:300}</code> | <p>Defaults to 300 for a window of two days or less that still has five-minute periods kept, and to 3600 otherwise.</p>  |
| <code>nextToken</code> | <code>query: nextToken</code> | [NextToken](../shapes/NextToken.md) | No | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9_.-]+$&quot;</code> | <p>The token from the previous response. Keep other filters unchanged. Omit it to start from the first page.</p>  |
| <code>maxResults</code> | <code>query: maxResults</code> | [MetricMaxResults](../shapes/MetricMaxResults.md) | No | — | range: <code>{&quot;max&quot;:2016,&quot;min&quot;:1}</code> | <p>The maximum number of results to return on this page.</p>  |

## Response syntax

```http
HTTP/1.1 200
Content-Type: application/json
```

### Response body

```json
{
  "periodSeconds": "<integer>",
  "startsAfter": "<timestamp>",
  "startsBefore": "<timestamp>",
  "completeBefore": "<timestamp>",
  "summary": "<structure>",
  "previousSummary": "<structure>",
  "periods": "<list>",
  "nextToken": "<string>"
}
```

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>periodSeconds</code> | <code>body: periodSeconds</code> | [MetricPeriodSeconds](../shapes/MetricPeriodSeconds.md) | Yes | — | range: <code>{&quot;max&quot;:3600,&quot;min&quot;:300}</code> | <p>The period width used, echoed so that a defaulted request says what it defaulted to.</p>  |
| <code>startsAfter</code> | <code>body: startsAfter</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>The window reported, after widening to whole periods.</p>  |
| <code>startsBefore</code> | <code>body: startsBefore</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>The exclusive end of the reported time window.</p>  |
| <code>completeBefore</code> | <code>body: completeBefore</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>Periods starting before this instant are final in normal operation: they have received all of their traffic. A delivery delayed by a fault can still add to one afterwards.</p>  |
| <code>summary</code> | <code>body: summary</code> | [MetricTotals](../shapes/MetricTotals.md) | Yes | — | — | <p>The whole window's traffic, whichever page this is.</p>  |
| <code>previousSummary</code> | <code>body: previousSummary</code> | [MetricTotals](../shapes/MetricTotals.md) | No | — | — | <p>The traffic of the equal-length window just before this one, for comparison. Absent when that window is wholly older than this period width is kept.</p>  |
| <code>periods</code> | <code>body: periods</code> | [MetricPeriodList](../shapes/MetricPeriodList.md) | Yes | — | length: <code>{&quot;max&quot;:2016,&quot;min&quot;:null}</code> | <p>Traffic periods in chronological order.</p>  |
| <code>nextToken</code> | <code>body: nextToken</code> | [NextToken](../shapes/NextToken.md) | No | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9_.-]+$&quot;</code> | <p>Present when there are more results. Absent on the last page.</p>  |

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
| items | <code>periods</code> |
| pageSize | <code>maxResults</code> |

Follow the output token until absent or empty; reject repeated tokens.

## Examples

### Read a recent interval with no recorded traffic


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graphs/g_01jc5xa3b4c5d6e7f8g9h0jkmn_iad/metrics?startsAfter=2026-11-18T09%3A00%3A00Z&startsBefore=2026-11-18T09%3A05%3A00Z&periodSeconds=300&maxResults=100 HTTP/1.1
```

Response:

```http
HTTP/1.1 200
Content-Type: application/json

{
  "completeBefore": "2026-11-18T09:20:00Z",
  "periodSeconds": 300,
  "periods": [
    {
      "billingRefusals": 0,
      "clientErrors": 0,
      "coldStarts": 0,
      "egressBytes": 0,
      "jobsFinished": [],
      "readRequests": 0,
      "readUnits": 0,
      "refusalsByLimit": [],
      "rejectedWrites": {
        "clientTokenReused": 0,
        "inputUnavailable": 0,
        "processingExhausted": 0,
        "statementRefused": 0
      },
      "serverErrors": 0,
      "startsAt": "2026-11-18T09:00:00Z",
      "stoppedStatements": {
        "exceeded": 0,
        "timedOut": 0
      },
      "throttledRequests": 0,
      "writeRequests": 0,
      "writeUnits": 0
    }
  ],
  "previousSummary": {
    "billingRefusals": 0,
    "clientErrors": 0,
    "coldStarts": 0,
    "egressBytes": 0,
    "jobsFinished": [],
    "readRequests": 0,
    "readUnits": 0,
    "refusalsByLimit": [],
    "rejectedWrites": {
      "clientTokenReused": 0,
      "inputUnavailable": 0,
      "processingExhausted": 0,
      "statementRefused": 0
    },
    "serverErrors": 0,
    "stoppedStatements": {
      "exceeded": 0,
      "timedOut": 0
    },
    "throttledRequests": 0,
    "writeRequests": 0,
    "writeUnits": 0
  },
  "startsAfter": "2026-11-18T09:00:00Z",
  "startsBefore": "2026-11-18T09:05:00Z",
  "summary": {
    "billingRefusals": 0,
    "clientErrors": 0,
    "coldStarts": 0,
    "egressBytes": 0,
    "jobsFinished": [],
    "readRequests": 0,
    "readUnits": 0,
    "refusalsByLimit": [],
    "rejectedWrites": {
      "clientTokenReused": 0,
      "inputUnavailable": 0,
      "processingExhausted": 0,
      "statementRefused": 0
    },
    "serverErrors": 0,
    "stoppedStatements": {
      "exceeded": 0,
      "timedOut": 0
    },
    "throttledRequests": 0,
    "writeRequests": 0,
    "writeUnits": 0
  }
}
```

### Use credentials permitted to call this operation


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graphs/g_01jc5xa3b4c5d6e7f8g9h0jkmn_iad/metrics?startsAfter=2026-11-18T09%3A00%3A00Z&startsBefore=2026-11-18T09%3A05%3A00Z&periodSeconds=300&maxResults=100 HTTP/1.1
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
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graphs/g_01jc5xa3b4c5d6e7f8g9h0jkmn_iad/metrics?startsAfter=2026-11-18T09%3A00%3A00Z&startsBefore=2026-11-18T09%3A05%3A00Z&periodSeconds=300&maxResults=100 HTTP/1.1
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
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graphs/g_01jc5xa3b4c5d6e7f8g9h0jkmn_iad/metrics?startsAfter=2026-11-18T09%3A00%3A00Z&startsBefore=2026-11-18T09%3A05%3A00Z&periodSeconds=300&maxResults=100 HTTP/1.1
```

Error response:

```http
HTTP/1.1 404
Content-Type: application/json
X-Crucible-Error: ResourceNotFoundException

{
  "__type": "ResourceNotFoundException",
  "message": "no graph `g_01jc5xa3b4c5d6e7f8g9h0jkmn_iad`",
  "resourceId": "g_01jc5xa3b4c5d6e7f8g9h0jkmn_iad",
  "resourceType": "graph"
}
```

### Choose an interval whose start precedes its end


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graphs/g_01jc5xa3b4c5d6e7f8g9h0jkmn_iad/metrics?startsAfter=2026-11-18T09%3A05%3A00Z&startsBefore=2026-11-18T09%3A05%3A00Z&periodSeconds=300&maxResults=100 HTTP/1.1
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

### Restart paging when the continuation token is invalid


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graphs/g_01jc5xa3b4c5d6e7f8g9h0jkmn_iad/metrics?startsAfter=2026-11-18T09%3A00%3A00Z&startsBefore=2026-11-18T09%3A05%3A00Z&periodSeconds=300&nextToken=invalid-example-token&maxResults=100 HTTP/1.1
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
