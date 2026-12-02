# GraphBackupScheduleStatus

<p>Whether a backup schedule is enabled, disabled, or deleted.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>ENABLED</code> | <code>&quot;enabled&quot;</code> | <p>The schedule can create new backups.</p>  |
| <code>DISABLED</code> | <code>&quot;disabled&quot;</code> | <p>No new backups are scheduled.</p>  |
| <code>DELETED</code> | <code>&quot;deleted&quot;</code> | <p>The schedule was deleted.</p>  |
