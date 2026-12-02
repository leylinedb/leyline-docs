# ImportMapping

<p>What one rule for a set of files says about them. Files whose name
matches <code>pattern</code> (a glob; <code>*</code> matches any run of characters, <code>/</code>
included) get <code>header</code> applied as their column names. Their first line
is skipped as the file's own header unless <code>skipFirstLine</code> is <code>false</code>,
which makes it the first row of data. A mapping also gives <code>label</code> or
<code>edgeType</code> where the file has no <code>:LABEL</code> or <code>:TYPE</code> column —
LDBC keeps both in the directory name.</p>
<p>The header is in the Neo4j bulk-load dialect: <code>id:ID(Person)</code> names a
key column in the <code>Person</code> ID space, <code>:START_ID(Person)</code> and
<code>:END_ID(Comment)</code> the endpoints of an edge file, <code>name:string</code> a
property with a type. An ID space makes keys unique across files
whose ids overlap; the stored key becomes <code>Person:14</code>.</p>
<p>The suffix after a property's colon is the column's type, matched without
regard to case. The supported types are <code>string</code>, <code>char</code>, <code>int</code>, <code>long</code>,
<code>short</code>, <code>byte</code>, <code>float</code>, <code>double</code> and <code>boolean</code>. Every other suffix is
refused, an empty one included: unknown or reserved types such as <code>date</code>,
<code>datetime</code>, <code>point</code>, <code>vector</code> and <code>float[]</code>, and the <code>IGNORE</code> marker.
<a href="../operations/API_CreateImport.md">CreateImport</a> refuses such a <code>header</code> as invalid input naming the column.
An import whose file declares one in its own header line fails with
<code>unsupportedColumnType</code>, when that line names an <code>:ID</code>, <code>:START_ID</code> or
<code>:END_ID</code> column or a mapping matches the file; any other file's rows are
refused, as no row of it names a node or an edge.</p>
<p>Surrounding whitespace is removed from every cell first, and a cell that
is empty or only whitespace leaves the property out. What remains is read
by the column's type: <code>int</code>, <code>long</code>, <code>short</code> and <code>byte</code> store an integer;
<code>float</code> and <code>double</code> a finite float; <code>boolean</code> <code>true</code> or <code>false</code>; and
<code>string</code> and <code>char</code> keep the text as it is, never turning it into a number
or a boolean even when it looks like one. A value that does not fit its
declared type (<code>n/a</code> in an <code>int</code> column, <code>NaN</code> in a <code>float</code> column, <code>yes</code>
in a <code>boolean</code> column) refuses its row, which is counted with the other
refused rows. A column with no suffix is read by its text: a number
written without a fraction or exponent is an integer, another number a
float, <code>true</code> or <code>false</code> a boolean, and anything else a string. A whole
number outside the signed 64-bit range is not rounded to a float: it is
stored as a string, as written. The key, label and endpoint columns
(<code>:ID</code>, <code>:LABEL</code>, <code>:START_ID</code>, <code>:END_ID</code>, <code>:TYPE</code>) name roles, not
types. All of this holds for an edge file's property columns as for a
node file's: they are edge properties.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>pattern</code> | <code>pattern</code> | [ImportMappingGlob](../shapes/ImportMappingGlob.md) | Yes | — | length: <code>{&quot;max&quot;:300,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9._/-]*(\\*[A-Za-z0-9._/-]*){0,4}$&quot;</code> | <p>The glob the file name or object key must match. The first matching mapping applies.</p>  |
| <code>header</code> | <code>header</code> | [ImportHeaderLine](../shapes/ImportHeaderLine.md) | No | — | length: <code>{&quot;max&quot;:1024,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\x00-\\x08\\x0A-\\x1F\\x7F]+$&quot;</code> | <p>The header line to use instead of the file's own.</p>  |
| <code>skipFirstLine</code> | <code>skipFirstLine</code> | [SkipFirstLine](../shapes/SkipFirstLine.md) | No | — | — | <p>Whether the file's first line is a header to skip. Defaults to true when <code>header</code> is given, false otherwise. With a <code>header</code> and <code>false</code>, the file has no header line of its own: every line is a row, the first included, read under the mapping's column names.</p>  |
| <code>labels</code> | <code>labels</code> | [NodeLabelSet](../shapes/NodeLabelSet.md) | No | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:null}</code> | <p>Labels of every node in the file when it has no <code>:LABEL</code> column. A CSV :LABEL cell separates labels with semicolons.</p>  |
| <code>edgeType</code> | <code>edgeType</code> | [LabelName](../shapes/LabelName.md) | No | — | length: <code>{&quot;max&quot;:63,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z][A-Za-z0-9_]{0,62}$&quot;</code> | <p>The type of every edge in the file, when it has no <code>:TYPE</code> column.</p>  |
