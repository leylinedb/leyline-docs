# AuditEventCategory

<p>The operation's recording category. Independent of outcome and request capture.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>MANAGEMENT</code> | <code>&quot;management&quot;</code> | <p>A change to organization resources or access.</p>  |
| <code>METADATA_READ</code> | <code>&quot;metadataRead&quot;</code> | <p>A read of resource metadata.</p>  |
| <code>DATA_ACCESS</code> | <code>&quot;dataAccess&quot;</code> | <p>A graph query, result read, or data write.</p>  |
