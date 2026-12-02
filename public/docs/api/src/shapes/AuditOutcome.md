# AuditOutcome

<p>Whether an audited call succeeded, and if not, how it failed.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>SUCCEEDED</code> | <code>&quot;succeeded&quot;</code> | <p>The call was permitted and completed.</p>  |
| <code>DENIED</code> | <code>&quot;denied&quot;</code> | <p>The call was refused because the caller lacked permission.</p>  |
| <code>FAILED</code> | <code>&quot;failed&quot;</code> | <p>The call was permitted but did not complete.</p>  |
