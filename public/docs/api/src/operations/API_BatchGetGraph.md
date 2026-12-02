# BatchGetGraph

<p>Name several graphs in one request.</p>
<p>Returns a <a href="../shapes/GraphSummary.md">GraphSummary</a> for each graph the credentials may read, wherever
it lives. A graph that does not exist, or that the credentials may not
read, is reported in <code>errors</code> instead; the request itself still succeeds
when every graph appears there. Both lists preserve the relative request
order of their items. Up to 50 distinct graph ids may be requested, and
naming one twice fails the whole request.</p>

Protocol: <code>crucibleJson</code>.

## Authentication

- Bearer token (<code>crucible.api#httpBearerAuth</code>): send <code>Authorization: Bearer &lt;token&gt;</code>.

## Authorization

Requires no permission.

<p>Each graph requires read access. The response reports inaccessible or
missing graphs as item-level failures.</p>

## Request syntax

```http
POST /v1/organizations/{organizationId}/graphs/batch HTTP/1.1
Content-Type: application/json
Authorization: Bearer {token}
Leyline-Version: 2026-09-04
```

<code>Leyline-Version</code> names the release this page describes. A request without it is refused with HTTP 400, except for a sender-signed operation, which is served at the current release.

### Request parameters

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>path: organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |

### Request body

```json
{
  "graphIds": "<list>"
}
```

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>graphIds</code> | <code>body: graphIds</code> | [BatchGraphIds](../shapes/BatchGraphIds.md) | Yes | — | length: <code>{&quot;max&quot;:50,&quot;min&quot;:1}</code> | <p>The distinct graph identifiers to retrieve, up to 50.</p>  |

## Response syntax

```http
HTTP/1.1 200
Content-Type: application/json
```

### Response body

```json
{
  "graphs": "<list>",
  "errors": "<list>"
}
```

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>graphs</code> | <code>body: graphs</code> | [GraphSummaryList](../shapes/GraphSummaryList.md) | Yes | — | length: <code>{&quot;max&quot;:50,&quot;min&quot;:null}</code> | <p>Graphs returned on this page or by this batch.</p>  |
| <code>errors</code> | <code>body: errors</code> | [BatchGetGraphFailures](../shapes/BatchGetGraphFailures.md) | Yes | — | length: <code>{&quot;max&quot;:50,&quot;min&quot;:null}</code> | <p>Item-level failures, separate from the graphs returned.</p>  |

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

## Examples

### Read graph cards and report missing graphs


Request:

```http
POST /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graphs/batch HTTP/1.1
Content-Type: application/json

{
  "graphIds": [
    "g_01jc5xa3b4c5d6e7f8g9h0jkmn_iad",
    "g_01jc5xc9d0e1f2g3h4j5k6m7n8_iad"
  ]
}
```

Response:

```http
HTTP/1.1 200
Content-Type: application/json

{
  "errors": [
    {
      "code": "notFound",
      "graphId": "g_01jc5xc9d0e1f2g3h4j5k6m7n8_iad",
      "message": "no graph with this id exists in the organization"
    }
  ],
  "graphs": [
    {
      "homeRegion": "us-east-1",
      "id": "g_01jc5xa3b4c5d6e7f8g9h0jkmn_iad",
      "name": "people"
    }
  ]
}
```

### Back off when the API key request budget is exhausted


Request:

```http
POST /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graphs/batch HTTP/1.1
Content-Type: application/json

{
  "graphIds": [
    "g_01jc5xa3b4c5d6e7f8g9h0jkmn_iad",
    "g_01jc5xc9d0e1f2g3h4j5k6m7n8_iad"
  ]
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

### Request each graph identifier only once


Request:

```http
POST /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graphs/batch HTTP/1.1
Content-Type: application/json

{
  "graphIds": [
    "g_01jc5xa3b4c5d6e7f8g9h0jkmn_iad",
    "g_01jc5xa3b4c5d6e7f8g9h0jkmn_iad"
  ]
}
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
      "message": "each graph id must appear at most once in a batch",
      "name": "graphIds"
    }
  ],
  "message": "each graph id must appear at most once in a batch",
  "reason": "fieldValidationFailed"
}
```

### Report an unreadable graph as an item failure


Request:

```http
POST /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graphs/batch HTTP/1.1
Content-Type: application/json

{
  "graphIds": [
    "g_01jc5xa3b4c5d6e7f8g9h0jkmn_iad"
  ]
}
```

Response:

```http
HTTP/1.1 200
Content-Type: application/json

{
  "errors": [
    {
      "code": "accessDenied",
      "graphId": "g_01jc5xa3b4c5d6e7f8g9h0jkmn_iad",
      "message": "you may not read this graph"
    }
  ],
  "graphs": []
}
```
