# ListRates

<p>List the organization's prices: for each meter, the schedule in force today
and every later one already written, ordered by meter and then by the day
it takes effect.</p>
<p>Each rate identifies whether it is the standard price or an
organization-specific price, and always carries its tiers.</p>
<p>The default page size is 100 results.</p>

Protocol: <code>crucibleJson</code>.

## Authentication

- Bearer token (<code>crucible.api#httpBearerAuth</code>): send <code>Authorization: Bearer &lt;token&gt;</code>.

## Authorization

<p>Granted by <code>owner</code> or <code>usageViewer</code> at <code>organization</code>.</p>

## Request syntax

```http
GET /v1/organizations/{organizationId}/rates?nextToken={nextToken}&maxResults={maxResults} HTTP/1.1
Authorization: Bearer {token}
Leyline-Version: 2026-09-04
```

<code>Leyline-Version</code> names the release this page describes. A request without it is refused with HTTP 400, except for a sender-signed operation, which is served at the current release.

### Request parameters

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>path: organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization whose resources this request addresses.</p>  |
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
  "rates": "<list>",
  "nextToken": "<string>"
}
```

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>rates</code> | <code>body: rates</code> | [RateList](../shapes/RateList.md) | Yes | — | length: <code>{&quot;max&quot;:100,&quot;min&quot;:null}</code> | <p>Billing rates returned on this page.</p>  |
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
| items | <code>rates</code> |
| pageSize | <code>maxResults</code> |

Follow the output token until absent or empty; reject repeated tokens.

## Examples

### Read the rates currently in force


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/rates?maxResults=100 HTTP/1.1
```

Response:

```http
HTTP/1.1 200
Content-Type: application/json

{
  "rates": [
    {
      "effectiveFrom": "2026-10-01",
      "meterId": "backup.replicationBytes",
      "source": "default",
      "tiers": [
        {
          "priceMicroUsdPerUnit": 20000
        }
      ],
      "unit": "GB"
    },
    {
      "effectiveFrom": "2026-10-01",
      "meterId": "backup.restoreBytes",
      "source": "default",
      "tiers": [
        {
          "priceMicroUsdPerUnit": 20000
        }
      ],
      "unit": "GB"
    },
    {
      "effectiveFrom": "2026-10-19",
      "meterId": "import.bytes",
      "source": "default",
      "tiers": [
        {
          "priceMicroUsdPerUnit": 0,
          "upToMilliUnits": 100
        },
        {
          "priceMicroUsdPerUnit": 20000
        }
      ],
      "unit": "GB"
    },
    {
      "effectiveFrom": "2026-10-19",
      "meterId": "query.readRequests",
      "source": "default",
      "tierPool": "requests",
      "tiers": [
        {
          "priceMicroUsdPerUnit": 0,
          "upToMilliUnits": 10
        },
        {
          "priceMicroUsdPerUnit": 3000000
        }
      ],
      "unit": "M requests"
    },
    {
      "effectiveFrom": "2026-10-19",
      "meterId": "query.readUnits",
      "source": "default",
      "tiers": [
        {
          "priceMicroUsdPerUnit": 0,
          "upToMilliUnits": 1000
        },
        {
          "priceMicroUsdPerUnit": 40000
        }
      ],
      "unit": "M read units"
    },
    {
      "effectiveFrom": "2026-10-19",
      "meterId": "query.writeRequests",
      "source": "default",
      "tierPool": "requests",
      "tiers": [
        {
          "priceMicroUsdPerUnit": 0,
          "upToMilliUnits": 10
        },
        {
          "priceMicroUsdPerUnit": 10000000
        }
      ],
      "unit": "M requests"
    },
    {
      "effectiveFrom": "2026-10-19",
      "meterId": "query.writeUnits",
      "source": "default",
      "tiers": [
        {
          "priceMicroUsdPerUnit": 0,
          "upToMilliUnits": 10
        },
        {
          "priceMicroUsdPerUnit": 1000000
        }
      ],
      "unit": "M write units"
    },
    {
      "effectiveFrom": "2026-10-01",
      "meterId": "storage.backup",
      "source": "default",
      "tiers": [
        {
          "priceMicroUsdPerUnit": 50000
        }
      ],
      "unit": "GB-month"
    },
    {
      "effectiveFrom": "2026-10-01",
      "meterId": "storage.backupReplica",
      "source": "default",
      "tiers": [
        {
          "priceMicroUsdPerUnit": 50000
        }
      ],
      "unit": "GB-month"
    },
    {
      "effectiveFrom": "2026-10-19",
      "meterId": "storage.data",
      "source": "default",
      "tierPool": "storage",
      "tiers": [
        {
          "priceMicroUsdPerUnit": 0,
          "upToMilliUnits": 100
        },
        {
          "priceMicroUsdPerUnit": 100000
        }
      ],
      "unit": "GB-month"
    },
    {
      "effectiveFrom": "2026-10-04",
      "meterId": "storage.history",
      "source": "default",
      "tiers": [
        {
          "priceMicroUsdPerUnit": 50000
        }
      ],
      "unit": "GB-month"
    },
    {
      "effectiveFrom": "2026-10-19",
      "meterId": "storage.index",
      "source": "default",
      "tierPool": "storage",
      "tiers": [
        {
          "priceMicroUsdPerUnit": 0,
          "upToMilliUnits": 100
        },
        {
          "priceMicroUsdPerUnit": 100000
        }
      ],
      "unit": "GB-month"
    },
    {
      "effectiveFrom": "2026-10-19",
      "meterId": "transfer.egressBytes",
      "source": "default",
      "tiers": [
        {
          "priceMicroUsdPerUnit": 0,
          "upToMilliUnits": 100
        },
        {
          "priceMicroUsdPerUnit": 90000
        }
      ],
      "unit": "GB"
    }
  ]
}
```

### Use credentials permitted to call this operation


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/rates?maxResults=100 HTTP/1.1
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
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/rates?maxResults=100 HTTP/1.1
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
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/rates?nextToken=invalid-example-token&maxResults=100 HTTP/1.1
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
