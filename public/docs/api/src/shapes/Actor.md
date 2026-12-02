# Actor

<p>A user or API key recorded at the time of an action.</p>
<p>The identifier, type, and optional label describe the actor at that time.
Later renames or deletion do not change this attribution.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>actorType</code> | <code>actorType</code> | [PrincipalType](../shapes/PrincipalType.md) | Yes | — | — | <p>Whether the caller was a person or an API key.</p>  |
| <code>actorId</code> | <code>actorId</code> | [PrincipalId](../shapes/PrincipalId.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9][A-Za-z0-9_-]*$&quot;</code> | <p>Which person or API key.</p>  |
| <code>label</code> | <code>label</code> | [RecordedLabel](../shapes/RecordedLabel.md) | No | — | length: <code>{&quot;max&quot;:320,&quot;min&quot;:1}</code> | <p>The server-derived name of the person or API key at the time — a display name for a person, a key's name for a key. A snapshot rather than a lookup, so it does not follow later renames and stays legible after deletion. Absent when nothing was known.</p>  |
