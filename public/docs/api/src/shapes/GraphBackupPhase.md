# GraphBackupPhase

<p>The stage a backup is currently processing.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>CAPTURING</code> | <code>&quot;capturing&quot;</code> | <p>Selecting and capturing a committed graph state.</p>  |
| <code>COPYING</code> | <code>&quot;copying&quot;</code> | <p>Copying the captured data.</p>  |
