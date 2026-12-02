# ListServiceAccountApiKeys

<p>List undeleted credentials belonging to this account, without secrets.
Without search, keys are ordered by identifier descending; with search,
they are ordered by relevance. The default page size is 100.
Keep filters unchanged while following nextToken.</p>

Protocol: <code>crucibleJson</code>.

## Authentication

- Bearer token (<code>crucible.api#httpBearerAuth</code>): send <code>Authorization: Bearer &lt;token&gt;</code>.

## Authorization

<p>Granted by <code>owner</code> or <code>accessAdmin</code> at <code>organization</code>.</p>

## Request syntax

```http
GET /v1/organizations/{organizationId}/service-accounts/{serviceAccountId}/api-keys?search={search}&nextToken={nextToken}&maxResults={maxResults} HTTP/1.1
Authorization: Bearer {token}
Leyline-Version: 2026-09-04
```

<code>Leyline-Version</code> names the release this page describes. A request without it is refused with HTTP 400, except for a sender-signed operation, which is served at the current release.

### Request parameters

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>path: organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>serviceAccountId</code> | <code>path: serviceAccountId</code> | [ServiceAccountId](../shapes/ServiceAccountId.md) | Yes | — | length: <code>{&quot;max&quot;:29,&quot;min&quot;:29}</code>; pattern: <code>&quot;^sa_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The service-assigned identifier of this account.</p>  |
| <code>search</code> | <code>query: search</code> | [SearchText](../shapes/SearchText.md) | No | — | length: <code>{&quot;max&quot;:128,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\x00-\\x1F\\x7F-\\x9F]+$&quot;</code> | <p>Match the credential name, identifier or hint.</p>  |
| <code>nextToken</code> | <code>query: nextToken</code> | [NextToken](../shapes/NextToken.md) | No | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9_.-]+$&quot;</code> | <p>The previous page's continuation token.</p>  |
| <code>maxResults</code> | <code>query: maxResults</code> | [MaxResults](../shapes/MaxResults.md) | No | — | range: <code>{&quot;max&quot;:100,&quot;min&quot;:1}</code> | <p>Page size, up to 100; defaults to 100.</p>  |

## Response syntax

```http
HTTP/1.1 200
Content-Type: application/json
```

### Response body

```json
{
  "apiKeys": "<list>",
  "total": "<structure>",
  "nextToken": "<string>"
}
```

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>apiKeys</code> | <code>body: apiKeys</code> | [ServiceAccountApiKeyList](../shapes/ServiceAccountApiKeyList.md) | Yes | — | length: <code>{&quot;max&quot;:100,&quot;min&quot;:null}</code> | <p>Credential metadata returned on this page.</p>  |
| <code>total</code> | <code>body: total</code> | [ListTotal](../shapes/ListTotal.md) | Yes | — | — | <p>Matching credential count, subject to the returned accuracy.</p>  |
| <code>nextToken</code> | <code>body: nextToken</code> | [NextToken](../shapes/NextToken.md) | No | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9_.-]+$&quot;</code> | <p>Present when more results remain.</p>  |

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
| items | <code>apiKeys</code> |
| pageSize | <code>maxResults</code> |

Follow the output token until absent or empty; reject repeated tokens.

## Examples

### List an account with no credentials


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/service-accounts/sa_01jc5xd1e2f3g4h5j6k7m8n9p0/api-keys?maxResults=100 HTTP/1.1
```

Response:

```http
HTTP/1.1 200
Content-Type: application/json

{
  "apiKeys": [],
  "total": {
    "accuracy": "exact",
    "count": 0
  }
}
```

### Use credentials permitted to call this operation


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/service-accounts/sa_01jc5xd1e2f3g4h5j6k7m8n9p0/api-keys?maxResults=100 HTTP/1.1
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
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/service-accounts/sa_01jc5xd1e2f3g4h5j6k7m8n9p0/api-keys?maxResults=100 HTTP/1.1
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

### Check that the resource belongs to the requested account


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/service-accounts/sa_01jc5xd1e2f3g4h5j6k7m8n9p0/api-keys?maxResults=100 HTTP/1.1
```

Error response:

```http
HTTP/1.1 404
Content-Type: application/json
X-Crucible-Error: ResourceNotFoundException

{
  "__type": "ResourceNotFoundException",
  "message": "no serviceAccount `sa_01jc5xd1e2f3g4h5j6k7m8n9p0`",
  "resourceId": "sa_01jc5xd1e2f3g4h5j6k7m8n9p0",
  "resourceType": "serviceAccount"
}
```

### Restart the listing when a continuation token is invalid


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/service-accounts/sa_01jc5xd1e2f3g4h5j6k7m8n9p0/api-keys?nextToken=invalid-example-token&maxResults=100 HTTP/1.1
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
