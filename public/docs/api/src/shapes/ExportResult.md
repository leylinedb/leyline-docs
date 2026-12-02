# ExportResult

<p>What a finished export wrote.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>manifestKey</code> | <code>manifestKey</code> | [S3ObjectKey](../shapes/S3ObjectKey.md) | Yes | — | length: <code>{&quot;max&quot;:1024,&quot;min&quot;:0}</code> | <p>The key of the manifest, relative to the destination's prefix. The manifest is written last, and only when every part is present, so its existence means the export is complete.</p>  |
| <code>generation</code> | <code>generation</code> | [GraphGeneration](../shapes/GraphGeneration.md) | Yes | — | range: <code>{&quot;max&quot;:9007199254740991,&quot;min&quot;:0}</code> | <p>The graph generation the export read. Every part comes from this one generation.</p>  |
| <code>nodes</code> | <code>nodes</code> | [Count](../shapes/Count.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Nodes written.</p>  |
| <code>edges</code> | <code>edges</code> | [Count](../shapes/Count.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Edges written.</p>  |
| <code>bytesWritten</code> | <code>bytesWritten</code> | [ByteCount](../shapes/ByteCount.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Bytes written to the destination, parts and manifest together.</p>  |
