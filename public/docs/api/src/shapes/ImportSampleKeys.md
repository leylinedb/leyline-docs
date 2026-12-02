# ImportSampleKeys

<p>Up to ten object keys sampled from an S3 source listing.</p>

Type: <code>list</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>member</code> | <code>member</code> | [S3ObjectKey](../shapes/S3ObjectKey.md) | No | — | length: <code>{&quot;max&quot;:1024,&quot;min&quot;:0}</code> |  |

Constraints: length: <code>{&quot;max&quot;:10,&quot;min&quot;:null}</code>.
