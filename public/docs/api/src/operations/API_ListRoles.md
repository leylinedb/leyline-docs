# ListRoles

<p>List the roles a binding may carry, with what each one permits.</p>
<p>This is the catalogue a client builds a role picker from, so a role added
to Leyline appears without a client change. It is the same for every
principal of the organization: it says which roles exist and how they may
be bound, not which roles the caller holds or may grant. Read bindings
with <a href="../operations/API_ListRoleBindings.md">ListRoleBindings</a>.</p>
<p>Roles are returned in the order the product presents them: administration
first, then graph roles by decreasing authority, then the read-mostly
organization roles.</p>
<p>The default page size is 100 results.</p>

Protocol: <code>crucibleJson</code>.

## Authentication

- Bearer token (<code>crucible.api#httpBearerAuth</code>): send <code>Authorization: Bearer &lt;token&gt;</code>.

## Authorization

Requires no permission.

<p>Requires organization membership. The role catalog is the same for
every organization.</p>

## Request syntax

```http
GET /v1/organizations/{organizationId}/roles?nextToken={nextToken}&maxResults={maxResults} HTTP/1.1
Authorization: Bearer {token}
Leyline-Version: 2026-09-04
```

<code>Leyline-Version</code> names the release this page describes. A request without it is refused with HTTP 400, except for a sender-signed operation, which is served at the current release.

### Request parameters

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>path: organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization whose resources this request addresses.</p>  |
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
  "roles": "<list>",
  "nextToken": "<string>"
}
```

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>roles</code> | <code>body: roles</code> | [RoleSummaryList](../shapes/RoleSummaryList.md) | Yes | — | length: <code>{&quot;max&quot;:100,&quot;min&quot;:null}</code> | <p>Product roles returned on this page.</p>  |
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
| items | <code>roles</code> |
| pageSize | <code>maxResults</code> |

Follow the output token until absent or empty; reject repeated tokens.

## Examples

### Read the complete role catalogue


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/roles?maxResults=100 HTTP/1.1
```

Response:

```http
HTTP/1.1 200
Content-Type: application/json

{
  "roles": [
    {
      "actions": [
        "settings:read",
        "settings:manage",
        "organization:read",
        "organization:update",
        "organization:delete",
        "member:read",
        "member:manage",
        "apiKey:read",
        "apiKey:manage",
        "serviceAccount:read",
        "serviceAccount:manage",
        "roleBinding:read",
        "roleBinding:manage",
        "graphGroup:read",
        "graphGroup:manage",
        "history:read",
        "history:restore",
        "usage:read",
        "billing:manage",
        "audit:read",
        "audit:manage",
        "backup:read",
        "backup:create",
        "backup:update",
        "backup:delete",
        "backup:restore",
        "backupSchedule:read",
        "backupSchedule:manage"
      ],
      "assignableBy": "owner",
      "description": "Every organization-scoped action, including owner and access-admin changes, backups and schedules, and reading and restoring retained histories. Grants no graph data access.",
      "principalTypes": [
        "user"
      ],
      "role": "owner",
      "scopeTypes": [
        "organization"
      ]
    },
    {
      "actions": [
        "settings:read",
        "organization:read",
        "member:read",
        "member:manage",
        "apiKey:read",
        "apiKey:manage",
        "serviceAccount:read",
        "serviceAccount:manage",
        "roleBinding:read",
        "roleBinding:manage"
      ],
      "assignableBy": "owner",
      "description": "Manage members, API keys, service accounts and non-privileged role bindings; read the organization's settings.",
      "principalTypes": [
        "user"
      ],
      "role": "accessAdmin",
      "scopeTypes": [
        "organization"
      ]
    },
    {
      "actions": [
        "history:read",
        "graph:read",
        "graph:create",
        "graph:write",
        "graph:manage"
      ],
      "assignableBy": "accessAdmin",
      "description": "Read, write, configure and delete graphs in the binding's graph scope. Creates graphs only in allGraphs scope.",
      "principalTypes": [
        "user",
        "apiKey",
        "serviceAccount"
      ],
      "role": "graphAdmin",
      "scopeTypes": [
        "allGraphs",
        "graph"
      ]
    },
    {
      "actions": [
        "graph:create"
      ],
      "assignableBy": "accessAdmin",
      "description": "Create graphs in the organization and receive graphAdmin on each, unless allGraphs graphAdmin already covers it. Grants no access to existing graphs.",
      "principalTypes": [
        "user",
        "apiKey",
        "serviceAccount"
      ],
      "role": "graphCreator",
      "scopeTypes": [
        "organization"
      ]
    },
    {
      "actions": [
        "graphGroup:read",
        "graphGroup:manage"
      ],
      "assignableBy": "accessAdmin",
      "description": "Manage graph groups and membership without granting access to graph data.",
      "principalTypes": [
        "user",
        "apiKey",
        "serviceAccount"
      ],
      "role": "graphGroupAdmin",
      "scopeTypes": [
        "organization"
      ]
    },
    {
      "actions": [
        "graph:read",
        "graph:write"
      ],
      "assignableBy": "accessAdmin",
      "description": "Read and write graph data in the binding's graph scope.",
      "principalTypes": [
        "user",
        "apiKey",
        "serviceAccount"
      ],
      "role": "graphWriter",
      "scopeTypes": [
        "allGraphs",
        "graph"
      ]
    },
    {
      "actions": [
        "graph:read"
      ],
      "assignableBy": "accessAdmin",
      "description": "Read graph data in the binding's graph scope.",
      "principalTypes": [
        "user",
        "apiKey",
        "serviceAccount"
      ],
      "role": "graphReader",
      "scopeTypes": [
        "allGraphs",
        "graph"
      ]
    },
    {
      "actions": [
        "usage:read"
      ],
      "assignableBy": "accessAdmin",
      "description": "View usage, rates and billing line items.",
      "principalTypes": [
        "user",
        "apiKey",
        "serviceAccount"
      ],
      "role": "usageViewer",
      "scopeTypes": [
        "organization"
      ]
    },
    {
      "actions": [
        "audit:read"
      ],
      "assignableBy": "accessAdmin",
      "description": "Read the organization's audit history and configuration.",
      "principalTypes": [
        "user",
        "apiKey",
        "serviceAccount"
      ],
      "role": "auditViewer",
      "scopeTypes": [
        "organization"
      ]
    },
    {
      "actions": [
        "audit:read",
        "audit:manage"
      ],
      "assignableBy": "owner",
      "description": "Read and change the organization's audit configuration, including turning auditing off. Only an owner may grant it.",
      "principalTypes": [
        "user"
      ],
      "role": "auditAdmin",
      "scopeTypes": [
        "organization"
      ]
    },
    {
      "actions": [
        "backup:read",
        "backupSchedule:read"
      ],
      "assignableBy": "accessAdmin",
      "description": "Inspect recovery metadata without restoring graph data.",
      "principalTypes": [
        "user",
        "apiKey",
        "serviceAccount"
      ],
      "role": "backupViewer",
      "scopeTypes": [
        "organization"
      ]
    },
    {
      "actions": [
        "backup:read",
        "backup:create",
        "backup:update",
        "backup:delete",
        "backup:restore",
        "backupSchedule:read",
        "backupSchedule:manage"
      ],
      "assignableBy": "accessAdmin",
      "description": "Manage organization backups and schedules; source and target graph grants are also required.",
      "principalTypes": [
        "user",
        "apiKey",
        "serviceAccount"
      ],
      "role": "backupAdmin",
      "scopeTypes": [
        "organization"
      ]
    },
    {
      "actions": [
        "history:read"
      ],
      "assignableBy": "accessAdmin",
      "description": "Read retained graph history, including retired sources, in the binding scope.",
      "principalTypes": [
        "user",
        "apiKey",
        "serviceAccount"
      ],
      "role": "historyReader",
      "scopeTypes": [
        "allHistories",
        "history"
      ]
    },
    {
      "actions": [
        "history:read",
        "history:restore"
      ],
      "assignableBy": "accessAdmin",
      "description": "Read and restore retained graph history in the binding scope.",
      "principalTypes": [
        "user",
        "apiKey",
        "serviceAccount"
      ],
      "role": "historyAdmin",
      "scopeTypes": [
        "allHistories",
        "history"
      ]
    }
  ]
}
```

### Use credentials permitted to call this operation


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/roles?maxResults=100 HTTP/1.1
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
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/roles?maxResults=100 HTTP/1.1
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
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/roles?nextToken=invalid-example-token&maxResults=100 HTTP/1.1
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
