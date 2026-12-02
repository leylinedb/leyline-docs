# ResourceNotFoundException

<p>The request names something that does not exist.</p>
<p>Also returned for something that exists but belongs to another
organization: whether a thing exists is itself private to the organization
that owns it.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>requestId</code> | <code>requestId</code> | [RequestId](../shapes/RequestId.md) | No | — | length: <code>{&quot;max&quot;:128,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[!-~]+$&quot;</code> | <p>Identifies this request, for support and for correlating your own logs with ours. Quote it when reporting a problem.</p>  |
| <code>message</code> | <code>message</code> | [ErrorMessage](../shapes/ErrorMessage.md) | Yes | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code> | <p>A human-readable description. Handle the error by its type and structured fields.</p>  |
| <code>resourceType</code> | <code>resourceType</code> | [ResourceType](../shapes/ResourceType.md) | No | — | — | <p>The type of resource that could not be found, when the refusal concerns a named resource.</p>  |
| <code>resourceId</code> | <code>resourceId</code> | [ResourceId](../shapes/ResourceId.md) | No | — | length: <code>{&quot;max&quot;:256,&quot;min&quot;:1}</code> | <p>The identifier that did not resolve. Absent on the same terms as <code>resourceType</code>.</p>  |
