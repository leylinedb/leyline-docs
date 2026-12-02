# ImportDiscovery

<p>What <a href="../operations/API_StartImport.md">StartImport</a> found under an S3 source's prefix.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>objects</code> | <code>objects</code> | [Count](../shapes/Count.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Objects that will be read.</p>  |
| <code>bytes</code> | <code>bytes</code> | [ByteCount](../shapes/ByteCount.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Their total size.</p>  |
