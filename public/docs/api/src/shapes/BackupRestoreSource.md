# BackupRestoreSource

<p>An available backup to restore.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>backupId</code> | <code>backupId</code> | [GraphBackupId](../shapes/GraphBackupId.md) | Yes | — | length: <code>{&quot;max&quot;:40,&quot;min&quot;:35}</code>; pattern: <code>&quot;^gb[_-]([a-z]{3}[0-9]-)?[0-9a-f]{32}$&quot;</code> | <p>The available backup's identifier.</p>  |
