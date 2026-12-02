# ListRegions

<p>List the regions Leyline serves from, with what each one does.</p>
<p>This is the catalogue a client builds a region picker from, so a region
added to Leyline appears without a client change. It is the same for every
caller and needs no organization: it says where graphs can live and where
the control plane runs, not where any particular graph is. A graph's own
region is its <code>homeRegion</code>; an organization's is its <code>homeRegion</code> too, the
default for the graphs it creates.</p>
<p>Every response from this API also carries an <code>x-leyline-region</code> header
naming the region that produced it, so residency can be verified per
request rather than inferred.</p>
<p>Regions are returned with the control region first.</p>
<p>The default page size is 100 results.
The order of other regions is unspecified.</p>

Protocol: <code>crucibleJson</code>.

## Authentication

- Bearer token (<code>crucible.api#httpBearerAuth</code>): send <code>Authorization: Bearer &lt;token&gt;</code>.

## Authorization

Requires no permission.

<p>Any authenticated caller may list the regions.</p>

## Request syntax

```http
GET /v1/regions?nextToken={nextToken}&maxResults={maxResults} HTTP/1.1
Authorization: Bearer {token}
Leyline-Version: 2026-09-04
```

<code>Leyline-Version</code> names the release this page describes. A request without it is refused with HTTP 400, except for a sender-signed operation, which is served at the current release.

### Request parameters

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>nextToken</code> | <code>query: nextToken</code> | [NextToken](../shapes/NextToken.md) | No | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9_.-]+$&quot;</code> | <p>The token from the previous response. Keep other filters unchanged. Omit it to start from the first page.</p>  |
| <code>maxResults</code> | <code>query: maxResults</code> | [MaxResults](../shapes/MaxResults.md) | No | — | range: <code>{&quot;max&quot;:100,&quot;min&quot;:1}</code> | <p>Maximum results per page. Defaults to 100.</p>  |

## Response syntax

```http
HTTP/1.1 200
Content-Type: application/json
```

### Response body

```json
{
  "regions": "<list>",
  "nextToken": "<string>"
}
```

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>regions</code> | <code>body: regions</code> | [RegionSummaryList](../shapes/RegionSummaryList.md) | Yes | — | length: <code>{&quot;max&quot;:100,&quot;min&quot;:null}</code> | <p>Available regions returned on this page.</p>  |
| <code>nextToken</code> | <code>body: nextToken</code> | [NextToken](../shapes/NextToken.md) | No | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9_.-]+$&quot;</code> | <p>Present when there are more results. Absent on the last page.</p>  |

## Errors

| Error | Code | HTTP status | Fault | Retryable | Description |
|---|---|---|---|---|---|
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
| items | <code>regions</code> |
| pageSize | <code>maxResults</code> |

Follow the output token until absent or empty; reject repeated tokens.

## Examples

### Discover the serving regions


Request:

```http
GET /v1/regions?maxResults=100 HTTP/1.1
```

Response:

```http
HTTP/1.1 200
Content-Type: application/json

{
  "regions": [
    {
      "capabilities": [
        "control",
        "graphHome"
      ],
      "displayName": "US East (N. Virginia)",
      "region": "us-east-1",
      "status": "serving"
    },
    {
      "capabilities": [
        "graphHome"
      ],
      "displayName": "Europe (Ireland)",
      "region": "eu-west-1",
      "status": "serving"
    }
  ]
}
```

### Use credentials permitted to call this operation


Request:

```http
GET /v1/regions?maxResults=100 HTTP/1.1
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
GET /v1/regions?maxResults=100 HTTP/1.1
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

### Restart the listing when a continuation token is invalid


Request:

```http
GET /v1/regions?nextToken=invalid-example-token&maxResults=100 HTTP/1.1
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
