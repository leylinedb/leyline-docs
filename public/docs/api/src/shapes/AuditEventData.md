# AuditEventData

<p>One recorded call.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>id</code> | <code>id</code> | [AuditEventId](../shapes/AuditEventId.md) | Yes | — | length: <code>{&quot;max&quot;:128,&quot;min&quot;:1}</code> | <p>Identifies this event.</p>  |
| <code>occurredAt</code> | <code>occurredAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When the call was made.</p>  |
| <code>requestId</code> | <code>requestId</code> | [RequestId](../shapes/RequestId.md) | Yes | — | length: <code>{&quot;max&quot;:128,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[!-~]+$&quot;</code> | <p>Identifies the request this event records. Matches the <code>requestId</code> returned to the caller.</p>  |
| <code>actor</code> | <code>actor</code> | [AuditActor](../shapes/AuditActor.md) | Yes | — | — | <p>Who made the call.</p>  |
| <code>action</code> | <code>action</code> | [AuditAction](../shapes/AuditAction.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z][A-Za-z0-9]{0,63}$&quot;</code> | <p>Which operation was called.</p>  |
| <code>category</code> | <code>category</code> | [AuditEventCategory](../shapes/AuditEventCategory.md) | No | — | — | <p>Absent for events recorded before operation classification was introduced.</p>  |
| <code>permission</code> | <code>permission</code> | [AuditPermission](../shapes/AuditPermission.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code> | <p>The action checked for this call, as recorded. Assign access through roles rather than individual actions.</p>  |
| <code>scope</code> | <code>scope</code> | [AuditResource](../shapes/AuditResource.md) | Yes | — | — | <p>The resource on which access was checked.</p>  |
| <code>outcome</code> | <code>outcome</code> | [AuditOutcome](../shapes/AuditOutcome.md) | Yes | — | — | <p>Whether the call succeeded, was denied, or failed.</p>  |
| <code>statusCode</code> | <code>statusCode</code> | [HttpStatusCode](../shapes/HttpStatusCode.md) | Yes | — | range: <code>{&quot;max&quot;:599,&quot;min&quot;:100}</code> | <p>The HTTP status the caller received.</p>  |
| <code>errorCode</code> | <code>errorCode</code> | [ErrorCode](../shapes/ErrorCode.md) | No | — | length: <code>{&quot;max&quot;:128,&quot;min&quot;:1}</code> | <p>Which error was returned, when the call did not succeed.</p>  |
| <code>durationMilliseconds</code> | <code>durationMilliseconds</code> | [Milliseconds](../shapes/Milliseconds.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>How long the call took, in milliseconds.</p>  |
| <code>meteredReadUnits</code> | <code>meteredReadUnits</code> | [ReadUnits](../shapes/ReadUnits.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Read units billed for this call, where it was a query.</p>  |
| <code>request</code> | <code>request</code> | [AuditRequest](../shapes/AuditRequest.md) | No | — | — | <p>Selected request fields recorded with their API names and JSON types. These fields can be present even when a validated request was later denied or failed; their presence does not prove a change occurred. Absent when no fields were captured or the capture exceeded 16 KiB.</p>  |
| <code>target</code> | <code>target</code> | [AuditResource](../shapes/AuditResource.md) | No | — | — | <p>The resource the call acted on, when it was recorded. Absent for events recorded without a target.</p>  |
| <code>credentialType</code> | <code>credentialType</code> | [AuditCredentialKind](../shapes/AuditCredentialKind.md) | No | — | length: <code>{&quot;max&quot;:32,&quot;min&quot;:1}</code> | <p>The credential presented with the request. Absent for calls without an API key and for events recorded before credential snapshots.</p>  |
| <code>credentialId</code> | <code>credentialId</code> | [AuditActorId](../shapes/AuditActorId.md) | No | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$&quot;</code> | <p>The credential's identifier at the time of the event. This identifies the API key; the secret is never recorded.</p>  |
