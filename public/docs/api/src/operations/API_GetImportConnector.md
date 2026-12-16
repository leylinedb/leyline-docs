# GetImportConnector

<p>Get the IAM principal and policies needed for an S3 import source.</p>
<p>Configure your role to trust <code>principalArn</code> and require
<code>sts:ExternalId</code> equal to the returned <code>externalId</code>. This binds role
assumption to your Leyline organization.</p>
<p>The response includes a trust policy and a read policy. Replace the
read policy's <code>BUCKET</code> placeholder with your bucket name, and <code>PREFIX</code>
with your source prefix without its leading or trailing <code>/</code>: for the
prefix <code>people/</code>, write <code>people</code>. Import sources ignore those slashes too,
so <code>people/</code> and <code>people</code> name the same objects.</p>
<p>For SSE-KMS objects, also grant the role <code>kms:Decrypt</code> and
<code>kms:GenerateDataKey</code> on the encryption key ARN. Restrict the grant with
<code>kms:ViaService</code> set to the S3 service in the bucket's region, such as
<code>s3.us-east-1.amazonaws.com</code>, and allow the role to use the key in its key
policy.</p>

Protocol: <code>crucibleJson</code>.

## Authentication

- Bearer token (<code>crucible.api#httpBearerAuth</code>): send <code>Authorization: Bearer &lt;token&gt;</code>.

## Authorization

Requires no permission.

<p>Requires permission to read at least one of the organization's graphs,
through a role on that graph or on all graphs. Every role that can
import into a graph can read it. The response is the same for every
graph.</p>

## Request syntax

```http
GET /v1/organizations/{organizationId}/import-connector HTTP/1.1
Authorization: Bearer {token}
Leyline-Version: 2026-12-15
```

<code>Leyline-Version</code> names the release this page describes. A request without it is refused with HTTP 400, except for a sender-signed operation, which is served at the current release.

### Request parameters

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>path: organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization whose resources this request addresses.</p>  |

## Response syntax

```http
HTTP/1.1 200
Content-Type: application/json
```

### Response body

```json
{
  "principalArn": "<string>",
  "externalId": "<string>",
  "trustPolicy": "<string>",
  "readPolicy": "<string>"
}
```

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>principalArn</code> | <code>body: principalArn</code> | [IamRoleArn](../shapes/IamRoleArn.md) | Yes | — | length: <code>{&quot;max&quot;:606,&quot;min&quot;:32}</code>; pattern: <code>&quot;^arn:aws:iam::[0-9]{12}:role/([!-~]{1,510}/)?[A-Za-z0-9+=,.@_-]{1,64}$&quot;</code> | <p>The Leyline IAM role your import-source role must trust.</p>  |
| <code>externalId</code> | <code>body: externalId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The <code>sts:ExternalId</code> your trust policy must require.</p>  |
| <code>trustPolicy</code> | <code>body: trustPolicy</code> | [IamPolicyJson](../shapes/IamPolicyJson.md) | Yes | — | length: <code>{&quot;max&quot;:6144,&quot;min&quot;:2}</code> | <p>A trust policy document for your role, as JSON.</p>  |
| <code>readPolicy</code> | <code>body: readPolicy</code> | [IamPolicyJson](../shapes/IamPolicyJson.md) | Yes | — | length: <code>{&quot;max&quot;:6144,&quot;min&quot;:2}</code> | <p>A permissions policy granting the S3 actions an import needs, with <code>BUCKET</code> and <code>PREFIX</code> placeholders, as JSON.</p>  |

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

### Configure an import source role


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/import-connector HTTP/1.1
```

Response:

```http
HTTP/1.1 200
Content-Type: application/json

{
  "externalId": "o_01jc5x8m2q7r4t9v3w6y0z1a2b",
  "principalArn": "arn:aws:iam::999900001111:role/leyline-import-reader",
  "readPolicy": "{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [\n    {\n      \"Effect\": \"Allow\",\n      \"Action\": [\n        \"s3:ListBucket\",\n        \"s3:GetBucketLocation\"\n      ],\n      \"Resource\": \"arn:aws:s3:::BUCKET\",\n      \"Condition\": {\n        \"StringLike\": {\n          \"s3:prefix\": [\n            \"PREFIX/*\",\n            \"PREFIX\"\n          ]\n        }\n      }\n    },\n    {\n      \"Effect\": \"Allow\",\n      \"Action\": \"s3:GetObject\",\n      \"Resource\": \"arn:aws:s3:::BUCKET/PREFIX/*\"\n    }\n  ]\n}",
  "trustPolicy": "{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [\n    {\n      \"Effect\": \"Allow\",\n      \"Principal\": {\n        \"AWS\": \"arn:aws:iam::999900001111:role/leyline-import-reader\"\n      },\n      \"Action\": \"sts:AssumeRole\",\n      \"Condition\": {\n        \"StringEquals\": {\n          \"sts:ExternalId\": \"o_01jc5x8m2q7r4t9v3w6y0z1a2b\"\n        }\n      }\n    },\n    {\n      \"Effect\": \"Allow\",\n      \"Principal\": {\n        \"AWS\": \"arn:aws:iam::999900001111:role/leyline-import-reader\"\n      },\n      \"Action\": \"sts:SetSourceIdentity\"\n    }\n  ]\n}"
}
```

### Request the permission for this operation


Request:

```http
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/import-connector HTTP/1.1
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
GET /v1/organizations/o_01jc5x8m2q7r4t9v3w6y0z1a2b/import-connector HTTP/1.1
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
