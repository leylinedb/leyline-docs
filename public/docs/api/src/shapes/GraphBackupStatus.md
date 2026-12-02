# GraphBackupStatus

<p>Whether a backup is being created, is usable, or is unavailable.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>CREATING</code> | <code>&quot;creating&quot;</code> | <p>The backup is being created and cannot yet be used for recovery.</p>  |
| <code>AVAILABLE</code> | <code>&quot;available&quot;</code> | <p>The backup can be restored until it expires or is deleted.</p>  |
| <code>FAILED</code> | <code>&quot;failed&quot;</code> | <p>Backup creation failed. Read failureReason for the cause.</p>  |
| <code>EXPIRED</code> | <code>&quot;expired&quot;</code> | <p>The backup has expired and cannot be selected for a new restore.</p>  |
| <code>DELETED</code> | <code>&quot;deleted&quot;</code> | <p>The backup was deleted and cannot be selected for a new restore.</p>  |
