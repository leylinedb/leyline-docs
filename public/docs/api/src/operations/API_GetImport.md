# GetImport

<p>Retrieve an import's status, progress, counts, and failure details.
Poll this operation while the import runs.</p>

Protocol: <code>crucibleJson</code>.

## Authentication

- Bearer token (<code>crucible.api#httpBearerAuth</code>): send <code>Authorization: Bearer &lt;token&gt;</code>.

## Authorization

<p>Granted by <code>graphAdmin</code>, <code>graphWriter</code> or <code>graphReader</code> at <code>allGraphs</code> or <code>graph</code>.</p>

## Request syntax

```http
GET /v1/organizations/{organizationId}/graphs/{graphId}/imports/{importId} HTTP/1.1
Authorization: Bearer {token}
Leyline-Version: 2026-09-04
```

<code>Leyline-Version</code> names the release this page describes. A request without it is refused with HTTP 400, except for a sender-signed operation, which is served at the current release.

### Request parameters

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>path: organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>graphId</code> | <code>path: graphId</code> | [GraphId](../shapes/GraphId.md) | Yes | — | length: <code>{&quot;max&quot;:36,&quot;min&quot;:28}</code>; pattern: <code>&quot;^g_[0-9a-hjkmnp-tv-z]{26}(_([a-z]{3}-)?[a-z]{3})?$&quot;</code> | <p>The service-assigned graph identifier.</p>  |
| <code>importId</code> | <code>path: importId</code> | [ImportId](../shapes/ImportId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^j_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The service-assigned import identifier.</p>  |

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
  "import": "<structure>"
}
```

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>import</code> | <code>body: import</code> | [ImportJobData](../shapes/ImportJobData.md) | Yes | — | — | <p>The import's current state and progress.</p>  |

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

### Read the generation of a successful import


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graphs/g_01jc5xa3b4c5d6e7f8g9h0jkmn_iad/imports/j_01jc5xe2f3g4h5j6k7m8n9p0q1 HTTP/1.1
```

Response:

```http
HTTP/1.1 200
Content-Type: application/json

{
  "import": {
    "createdAt": "2026-10-16T09:30:00Z",
    "format": "jsonl",
    "generation": 3,
    "id": "j_01jc5xe2f3g4h5j6k7m8n9p0q1",
    "source": {
      "upload": {
        "files": [
          {
            "name": "nodes.jsonl",
            "sizeBytes": 67108864,
            "status": "uploaded"
          }
        ]
      }
    },
    "status": "done",
    "updatedAt": "2026-10-16T09:32:00Z"
  }
}
```

### Read the status of an import that has not started


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graphs/g_01jc5xa3b4c5d6e7f8g9h0jkmn_iad/imports/j_01jc5xe2f3g4h5j6k7m8n9p0q1 HTTP/1.1
```

Response:

```http
HTTP/1.1 200
Content-Type: application/json

{
  "import": {
    "createdAt": "2026-10-16T09:30:00Z",
    "format": "jsonl",
    "id": "j_01jc5xe2f3g4h5j6k7m8n9p0q1",
    "source": {
      "upload": {
        "files": [
          {
            "name": "nodes.jsonl",
            "sizeBytes": 67108864,
            "status": "pending"
          }
        ]
      }
    },
    "status": "pendingStart",
    "updatedAt": "2026-10-16T09:30:00Z"
  }
}
```

### Read the status of a running S3 import


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graphs/g_01jc5xa3b4c5d6e7f8g9h0jkmn_iad/imports/j_01jc5xe2f3g4h5j6k7m8n9p0q1 HTTP/1.1
```

Response:

```http
HTTP/1.1 200
Content-Type: application/json
Retry-After: 2

{
  "import": {
    "createdAt": "2026-10-16T09:30:00Z",
    "format": "jsonl",
    "id": "j_01jc5xe2f3g4h5j6k7m8n9p0q1",
    "source": {
      "s3": {
        "bucket": "example-graph-imports",
        "discovered": {
          "bytes": 64,
          "objects": 1
        },
        "prefix": "people/",
        "region": "us-east-1",
        "roleArn": "arn:aws:iam::111122223333:role/GraphImportSource"
      }
    },
    "status": "running",
    "updatedAt": "2026-10-16T09:31:00Z"
  }
}
```

### Request the permission for this operation


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graphs/g_01jc5xa3b4c5d6e7f8g9h0jkmn_iad/imports/j_01jc5xe2f3g4h5j6k7m8n9p0q1 HTTP/1.1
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
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graphs/g_01jc5xa3b4c5d6e7f8g9h0jkmn_iad/imports/j_01jc5xe2f3g4h5j6k7m8n9p0q1 HTTP/1.1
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

### Check that the requested import is available


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graphs/g_01jc5xa3b4c5d6e7f8g9h0jkmn_iad/imports/j_01jc5xe2f3g4h5j6k7m8n9p0q1 HTTP/1.1
```

Error response:

```http
HTTP/1.1 404
Content-Type: application/json
X-Crucible-Error: ResourceNotFoundException

{
  "__type": "ResourceNotFoundException",
  "message": "no import `j_01jc5xe2f3g4h5j6k7m8n9p0q1`",
  "resourceId": "j_01jc5xe2f3g4h5j6k7m8n9p0q1",
  "resourceType": "import"
}
```
