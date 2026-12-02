# IndexStatus

<p>Whether an index can be used yet.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>READY</code> | <code>&quot;ready&quot;</code> | <p>Built and in use. Queries that can use it, do.</p>  |
| <code>CREATING</code> | <code>&quot;creating&quot;</code> | <p>Declared and kept up to date for new writes while its build passes over existing data. Queries ignore it until that build completes, because an index covering only part of a graph would silently miss the rest. An index whose build completed can stay <code>creating</code> a short time before it becomes <code>ready</code>, and a query can use it then.</p>  |
| <code>CREATE_FAILED</code> | <code>&quot;createFailed&quot;</code> | <p>The build stopped and will not resume on its own. See <code>failureReason</code>.</p> <p>A query that does not name the index returns the same rows whether or not it uses one. An index whose build never finished is not used, which is where things stood before it was declared; one whose build finished before the failure can still be used. A <code>fulltext.search</code> call names its text index and is refused while that index is not built. Declare the index again to retry.</p>  |
