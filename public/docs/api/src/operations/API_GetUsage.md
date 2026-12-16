# GetUsage

<p>Retrieve one month of usage and cost for an organization.</p>
<p>The response includes every meter and the month's total. Use
<a href="../operations/API_ListUsageDays.md">ListUsageDays</a> for a daily series with settlement status, or
<a href="../operations/API_ListUsageLineItems.md">ListUsageLineItems</a> for an organization-wide breakdown by graph and day.</p>
<p>Figures reflect measured usage recorded so far, and work appears once it
is recorded. Each meter's <code>settledThrough</code> identifies its last settled
day. This date can precede the reported month. An unused meter settles
on its writer's schedule. A settled day's quantity stays fixed. Cost is
the sum of each day's usage priced at the rates in effect on that day, and
is not an invoice.
The current month also includes a usage projection.
This figure includes usage from every serving region. If any home is
unavailable, the request fails with <a href="../shapes/ServiceUnavailableException.md">ServiceUnavailableException</a>; no
partial figure is returned.</p>

Protocol: <code>crucibleJson</code>.

## Authentication

- Bearer token (<code>crucible.api#httpBearerAuth</code>): send <code>Authorization: Bearer &lt;token&gt;</code>.

## Authorization

<p>Granted by <code>owner</code> or <code>usageViewer</code> at <code>organization</code>.</p>

## Request syntax

```http
GET /v1/organizations/{organizationId}/usage?month={month} HTTP/1.1
Authorization: Bearer {token}
Leyline-Version: 2026-12-15
```

<code>Leyline-Version</code> names the release this page describes. A request without it is refused with HTTP 400, except for a sender-signed operation, which is served at the current release.

### Request parameters

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>path: organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization whose resources this request addresses.</p>  |
| <code>month</code> | <code>query: month</code> | [Month](../shapes/Month.md) | No | — | length: <code>{&quot;max&quot;:7,&quot;min&quot;:7}</code>; pattern: <code>&quot;^[0-9]{4}-(0[1-9]&#124;1[0-2])$&quot;</code> | <p>Which month to report. Defaults to the current one, which is also the only month that carries an estimate.</p>  |

## Response syntax

```http
HTTP/1.1 200
Content-Type: application/json
```

### Response body

```json
{
  "month": "<string>",
  "meters": "<list>",
  "totalMicroUsd": "<long>",
  "estimate": "<structure>"
}
```

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>month</code> | <code>body: month</code> | [Month](../shapes/Month.md) | Yes | — | length: <code>{&quot;max&quot;:7,&quot;min&quot;:7}</code>; pattern: <code>&quot;^[0-9]{4}-(0[1-9]&#124;1[0-2])$&quot;</code> | <p>The month reported, echoed so that a defaulted request says what it defaulted to.</p>  |
| <code>meters</code> | <code>body: meters</code> | [MeterTotalList](../shapes/MeterTotalList.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:null}</code> | <p>One total per meter, every meter listed whether or not it was used.</p>  |
| <code>totalMicroUsd</code> | <code>body: totalMicroUsd</code> | [MicroUsd](../shapes/MicroUsd.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>What the month cost across all serving regions, in millionths of a US dollar, with allowances and tiers applied once.</p>  |
| <code>estimate</code> | <code>body: estimate</code> | [UsageEstimate](../shapes/UsageEstimate.md) | No | — | — | <p>Where the month is heading. Present only for the current, incomplete month.</p>  |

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

## Examples

### Read an unused future month without a projection


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/usage?month=2099-01 HTTP/1.1
```

Response:

```http
HTTP/1.1 200
Content-Type: application/json

{
  "meters": [
    {
      "costMicroUsd": 0,
      "meterId": "storage.data",
      "settledThrough": "2026-12-03",
      "unit": "GB-month",
      "usageMilliUnits": 0
    },
    {
      "costMicroUsd": 0,
      "meterId": "storage.index",
      "settledThrough": "2026-12-03",
      "unit": "GB-month",
      "usageMilliUnits": 0
    },
    {
      "costMicroUsd": 0,
      "meterId": "storage.history",
      "settledThrough": "2026-12-03",
      "unit": "GB-month",
      "usageMilliUnits": 0
    },
    {
      "costMicroUsd": 0,
      "meterId": "query.readRequests",
      "settledThrough": "2026-12-01",
      "unit": "M requests",
      "usageMilliUnits": 0
    },
    {
      "costMicroUsd": 0,
      "meterId": "query.writeRequests",
      "settledThrough": "2026-12-01",
      "unit": "M requests",
      "usageMilliUnits": 0
    },
    {
      "costMicroUsd": 0,
      "meterId": "query.readUnits",
      "settledThrough": "2026-12-01",
      "unit": "M read units",
      "usageMilliUnits": 0
    },
    {
      "costMicroUsd": 0,
      "meterId": "query.writeUnits",
      "settledThrough": "2026-12-01",
      "unit": "M write units",
      "usageMilliUnits": 0
    },
    {
      "costMicroUsd": 0,
      "meterId": "algorithm.computeUnits",
      "settledThrough": "2026-12-08",
      "unit": "M compute units",
      "usageMilliUnits": 0
    },
    {
      "costMicroUsd": 0,
      "meterId": "import.bytes",
      "settledThrough": "2026-12-04",
      "unit": "GB",
      "usageMilliUnits": 0
    },
    {
      "costMicroUsd": 0,
      "meterId": "export.bytes",
      "settledThrough": "2026-12-04",
      "unit": "GB",
      "usageMilliUnits": 0
    },
    {
      "costMicroUsd": 0,
      "meterId": "storage.backup",
      "settledThrough": "2026-12-04",
      "unit": "GB-month",
      "usageMilliUnits": 0
    },
    {
      "costMicroUsd": 0,
      "meterId": "backup.restoreBytes",
      "settledThrough": "2026-12-04",
      "unit": "GB",
      "usageMilliUnits": 0
    },
    {
      "costMicroUsd": 0,
      "meterId": "storage.backupReplica",
      "settledThrough": "2026-12-04",
      "unit": "GB-month",
      "usageMilliUnits": 0
    },
    {
      "costMicroUsd": 0,
      "meterId": "backup.replicationBytes",
      "settledThrough": "2026-12-04",
      "unit": "GB",
      "usageMilliUnits": 0
    },
    {
      "costMicroUsd": 0,
      "meterId": "transfer.egressBytes",
      "settledThrough": "2026-12-01",
      "unit": "GB",
      "usageMilliUnits": 0
    }
  ],
  "month": "2099-01",
  "totalMicroUsd": 0
}
```

### Use credentials permitted to call this operation


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/usage?month=2099-01 HTTP/1.1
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
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/usage?month=2099-01 HTTP/1.1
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

### Retry when the unavailable home recovers


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/usage?month=2099-01 HTTP/1.1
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
