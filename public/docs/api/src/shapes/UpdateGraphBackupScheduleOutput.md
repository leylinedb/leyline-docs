# UpdateGraphBackupScheduleOutput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>schedule</code> | <code>schedule</code> | [GraphBackupScheduleData](../shapes/GraphBackupScheduleData.md) | Yes | — | — | <p>The backup schedule's current configuration and state.</p>  |
| <code>appliedRevision</code> | <code>appliedRevision</code> | [Revision](../shapes/Revision.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[0-9A-Za-z]+$&quot;</code> | <p>The revision applied by the original request, including on replay.</p>  |
| <code>replayed</code> | <code>replayed</code> | [Replayed](../shapes/Replayed.md) | Yes | — | — | <p>Whether this request returns an earlier change's outcome without applying it again.</p>  |
