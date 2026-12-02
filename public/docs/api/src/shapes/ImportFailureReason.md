# ImportFailureReason

<p>Why an import failed. Branch on this, never on a message.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>SOURCE_ACCESS_DENIED</code> | <code>&quot;sourceAccessDenied&quot;</code> | <p>Leyline could not read the S3 source: its connector could not assume the source's role, or the role was refused reading an object. Check the role's trust and read policies against GetImportConnector, then start a new import.</p>  |
| <code>SOURCE_NOT_FOUND</code> | <code>&quot;sourceNotFound&quot;</code> | <p>An object the import listed when it started, or its bucket, is gone. Restore it, or start a new import, which lists the source again.</p>  |
| <code>SOURCE_CHANGED</code> | <code>&quot;sourceChanged&quot;</code> | <p>An object changed while the import was reading it. Leave the source unchanged while an import runs, then start a new one.</p>  |
| <code>ROW_TOO_LONG</code> | <code>&quot;rowTooLong&quot;</code> | <p>A single row of the input is longer than 8 MiB. Split or remove the row (a row that long is almost always a missing line break), then start a new import.</p>  |
| <code>INFLATED_SIZE_EXCEEDED</code> | <code>&quot;inflatedSizeExceeded&quot;</code> | <p>A compressed file inflates past 32 GiB. Split it into several smaller files, then start a new import.</p>  |
| <code>INPUT_TOO_LARGE</code> | <code>&quot;inputTooLarge&quot;</code> | <p>A piece of a file needs more working space than one import task has, which many short relationship rows or large node properties can do to a file well inside the other limits. Split it into smaller files, then start a new import.</p>  |
| <code>UNSUPPORTED_COLUMN_TYPE</code> | <code>&quot;unsupportedColumnType&quot;</code> | <p>A CSV file's header declares a column type that is not supported. The supported types are <code>string</code>, <code>char</code>, <code>int</code>, <code>long</code>, <code>short</code>, <code>byte</code>, <code>float</code>, <code>double</code> and <code>boolean</code>, in any case; a column may also have no type. Correct the header, then start a new import.</p>  |
| <code>INTERNAL_ERROR</code> | <code>&quot;internalError&quot;</code> | <p>Something on the platform's side. Start a new import; if it repeats, contact support with the import id.</p>  |
