# IndexUsage

<p>How much storage one index occupied on one day.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>id</code> | <code>id</code> | [IndexId](../shapes/IndexId.md) | Yes | — | length: <code>{&quot;max&quot;:63,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z][A-Za-z0-9_-]{0,62}$&quot;</code> | <p>The index name chosen at creation.</p>  |
| <code>sizeBytes</code> | <code>sizeBytes</code> | [ByteCount](../shapes/ByteCount.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>The recorded daily storage in bytes.</p>  |
