# GraphBackupRegionalCopyStatus

<p>Whether an additional regional backup copy is usable.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>PENDING</code> | <code>&quot;pending&quot;</code> | <p>The copy has not started.</p>  |
| <code>COPYING</code> | <code>&quot;copying&quot;</code> | <p>The copy is being created.</p>  |
| <code>AVAILABLE</code> | <code>&quot;available&quot;</code> | <p>The regional copy is available.</p>  |
| <code>FAILED</code> | <code>&quot;failed&quot;</code> | <p>The copy failed.</p>  |
| <code>EXPIRED</code> | <code>&quot;expired&quot;</code> | <p>The copy has expired and cannot be selected for a new restore.</p>  |
| <code>DELETED</code> | <code>&quot;deleted&quot;</code> | <p>The copy was deleted.</p>  |
