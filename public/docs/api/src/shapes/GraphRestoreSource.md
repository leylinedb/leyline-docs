# GraphRestoreSource

<p>Select exactly one source: an available backup or a retained history state.</p>

Type: <code>union</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>backup</code> | <code>backup</code> | [BackupRestoreSource](../shapes/BackupRestoreSource.md) | No | — | — | <p>The available backup to restore.</p>  |
| <code>history</code> | <code>history</code> | [HistoryRestoreSource](../shapes/HistoryRestoreSource.md) | No | — | — | <p>The retained history and state to restore.</p>  |

A union carries exactly one member.
