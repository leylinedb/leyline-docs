# ListGraphs

<p>List the graphs your credentials can read, across all home regions.</p>
<p>Without <code>search</code>, results are ordered by identifier. Concurrent creates,
edits, or access changes can affect later pages; the listing is not a
snapshot. A page can be short or empty while <code>nextToken</code> is present.</p>
<p>Each graph's <code>generation</code>, counts and sizes are the last reported ones, not
live. They can lag recent synchronous writes, so a newly written graph can
list zero nodes and edges and no sizes while queries already return its
data. To count what a graph holds now, query it with <a href="../operations/API_ExecuteQuery.md">ExecuteQuery</a>.</p>
<p>With <code>search</code>, search names, descriptions, identifiers, and observed node
labels. Results are ordered by relevance across at most 1,000 matches.
Name matches rank above description and label matches. Search results
can lag changes, and observed labels can be sampled or outdated.
Use each graph's search metadata to assess freshness and coverage.</p>
<p>With <code>pinnedOnly</code>, list the signed-in user's saved pins in identifier
order, optionally narrowed by <code>search</code>.</p>
<p>The default page size is 100 results.</p>

Protocol: <code>crucibleJson</code>.

## Authentication

- Bearer token (<code>crucible.api#httpBearerAuth</code>): send <code>Authorization: Bearer &lt;token&gt;</code>.

## Authorization

Requires no permission.

<p>Returns only graphs the caller can read. A caller with no readable graphs
receives an empty page.</p>

## Request syntax

```http
GET /v1/organizations/{organizationId}/graphs?groupId={groupId}&ungroupedOnly={ungroupedOnly}&search={search}&pinnedOnly={pinnedOnly}&nextToken={nextToken}&maxResults={maxResults} HTTP/1.1
Authorization: Bearer {token}
Leyline-Version: 2026-12-15
```

<code>Leyline-Version</code> names the release this page describes. A request without it is refused with HTTP 400, except for a sender-signed operation, which is served at the current release.

### Request parameters

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>path: organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>groupId</code> | <code>query: groupId</code> | [GraphGroupId](../shapes/GraphGroupId.md) | No | — | length: <code>{&quot;max&quot;:29,&quot;min&quot;:29}</code>; pattern: <code>&quot;^gg_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>Return only graphs in this group. Recent membership changes can take time to appear.</p>  |
| <code>ungroupedOnly</code> | <code>query: ungroupedOnly</code> | [FilterFlag](../shapes/FilterFlag.md) | No | — | — | <p>Return only graphs without a group. Cannot be combined with groupId.</p>  |
| <code>search</code> | <code>query: search</code> | [SearchText](../shapes/SearchText.md) | No | — | length: <code>{&quot;max&quot;:128,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\x00-\\x1F\\x7F-\\x9F]+$&quot;</code> | <p>Words ANDed across graph id, name, description and observed labels. Each word matches a word it equals or begins, ignoring case and accents (<code>cafe</code> finds <code>Café</code>); a word of four or more characters also matches one typo away. At most eight distinct words. Punctuation separates words; a search with no word in it, blank or punctuation only, is invalid. Omit it to list without searching.</p>  |
| <code>pinnedOnly</code> | <code>query: pinnedOnly</code> | [FilterFlag](../shapes/FilterFlag.md) | No | — | — | <p>Search only the signed-in user's saved organization pins. API keys cannot enable this. A pin revision change invalidates continuation; pin-read failures never mean empty pins.</p>  |
| <code>nextToken</code> | <code>query: nextToken</code> | [NextToken](../shapes/NextToken.md) | No | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9_.-]+$&quot;</code> | <p>The token from the previous response. Keep other filters unchanged. Omit it to start from the first page.</p>  |
| <code>maxResults</code> | <code>query: maxResults</code> | [MaxResults](../shapes/MaxResults.md) | No | — | range: <code>{&quot;max&quot;:100,&quot;min&quot;:1}</code> | <p>Number of eligible graphs to return, unless fewer remain. Up to 100. Defaults to 100.</p>  |

## Response syntax

```http
HTTP/1.1 200
Content-Type: application/json
```

### Response body

```json
{
  "graphs": "<list>",
  "nextToken": "<string>"
}
```

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>graphs</code> | <code>body: graphs</code> | [GraphList](../shapes/GraphList.md) | Yes | — | length: <code>{&quot;max&quot;:100,&quot;min&quot;:null}</code> | <p>Graphs returned on this page or by this batch.</p>  |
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
| items | <code>graphs</code> |
| pageSize | <code>maxResults</code> |

Follow the output token until absent or empty; reject repeated tokens.

## Examples

### List the first page of graphs


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graphs?maxResults=1 HTTP/1.1
```

Response:

```http
HTTP/1.1 200
Content-Type: application/json

{
  "graphs": [
    {
      "createdAt": "2026-10-16T09:30:00.482Z",
      "description": "Accounts, devices and the transfers between them.",
      "edgeCount": 9310457,
      "generation": 42,
      "homeRegion": "us-east-1",
      "id": "g_01jc5xa3b4c5d6e7f8g9h0jkmn_iad",
      "indexBytes": 52428800,
      "membershipRevision": "0",
      "name": "fraud-rings",
      "nodeCount": 1840221,
      "sizeBytes": 734003200,
      "updatedAt": "2026-10-16T11:02:41.907Z"
    }
  ],
  "nextToken": "p1.k1.6Zn04jnSGnh60T_C3NzC4OQGlweB-gCBuMK6C1Rehr4Kd5IRJnaQsLqMbBgFDny-O2Oj0-_gndGsTqm7l1dKikak7r0g2IHs"
}
```

### Use a signed\-in user for pinned graph selection


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graphs?pinnedOnly=true HTTP/1.1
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
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graphs HTTP/1.1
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

### Restart pagination after a token becomes invalid


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/graphs?nextToken=invalid-page-token HTTP/1.1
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
