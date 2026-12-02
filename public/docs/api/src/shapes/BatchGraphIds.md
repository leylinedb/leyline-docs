# BatchGraphIds

<p>Between 1 and 50 distinct graph identifiers to retrieve.</p>

Type: <code>list</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>member</code> | <code>member</code> | [GraphId](../shapes/GraphId.md) | No | — | length: <code>{&quot;max&quot;:36,&quot;min&quot;:28}</code>; pattern: <code>&quot;^g_[0-9a-hjkmnp-tv-z]{26}(_([a-z]{3}-)?[a-z]{3})?$&quot;</code> |  |

Constraints: length: <code>{&quot;max&quot;:50,&quot;min&quot;:1}</code>.
