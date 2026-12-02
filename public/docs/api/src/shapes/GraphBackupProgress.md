# GraphBackupProgress

<p>The current backup stage and byte progress, when available.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>phase</code> | <code>phase</code> | [GraphBackupPhase](../shapes/GraphBackupPhase.md) | Yes | — | — | <p>The current backup stage.</p>  |
| <code>processedBytes</code> | <code>processedBytes</code> | [RecoveryCount](../shapes/RecoveryCount.md) | No | — | range: <code>{&quot;max&quot;:9007199254740991,&quot;min&quot;:0}</code> | <p>Bytes processed in the current progress report, when available.</p>  |
| <code>totalBytes</code> | <code>totalBytes</code> | [RecoveryCount](../shapes/RecoveryCount.md) | No | — | range: <code>{&quot;max&quot;:9007199254740991,&quot;min&quot;:0}</code> | <p>Total bytes expected by the progress report, when available.</p>  |
