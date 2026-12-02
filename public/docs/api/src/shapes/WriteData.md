# WriteData

<p>An accepted write's identifier, status, and completed generation.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>id</code> | <code>id</code> | [WriteId](../shapes/WriteId.md) | Yes | — | length: <code>{&quot;max&quot;:128,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9][A-Za-z0-9_-]*$&quot;</code> | <p>The write identifier returned by ExecuteQuery or RevertGraph.</p>  |
| <code>status</code> | <code>status</code> | [WriteStatus](../shapes/WriteStatus.md) | Yes | — | — | <p>Whether the write is queued, succeeded, or rejected.</p>  |
| <code>generation</code> | <code>generation</code> | [GraphGeneration](../shapes/GraphGeneration.md) | No | — | range: <code>{&quot;max&quot;:9007199254740991,&quot;min&quot;:0}</code> | <p>The completed write's generation. After success, pass it as <code>readView.atLeastGeneration</code> to read the committed result. Absent while the write is queued.</p>  |
| <code>rejectionReason</code> | <code>rejectionReason</code> | [WriteRejectionReason](../shapes/WriteRejectionReason.md) | No | — | — | <p>Why the write was rejected. Present only when <code>status</code> is <code>rejected</code>.</p>  |
| <code>readUnits</code> | <code>readUnits</code> | [ReadUnits](../shapes/ReadUnits.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Read units billed for the write. A rejected write that read data is billed for it; zero means the write was billed no read units. Absent while the write is queued, and when a completed write's usage was not recorded.</p>  |
| <code>writeUnits</code> | <code>writeUnits</code> | [WriteUnits](../shapes/WriteUnits.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Write units billed for the write; zero for a rejected write or one that changed no row. Present and absent together with <code>readUnits</code>.</p>  |
