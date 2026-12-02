# ImportFormat

<p>The file format of an import's source files.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>JSONL</code> | <code>&quot;jsonl&quot;</code> | <p>One JSON object per line. A node can be <code>{"key": "alice", "labels": ["Person"], "name": "Alice"}</code>. An edge can be <code>{"src": "alice", "label": "FOLLOWS", "dst": "bob", "since": 2024}</code>: <code>label</code> is the relationship's type, and every other member of an edge row is a relationship property. A property's type is the type of its JSON value: a string, a number (one written without a fraction or exponent is an integer, any other a float) or a boolean. A <code>null</code> property is left out; arrays and objects are refused, as is a name beginning <code>__</code>. Node and relationship properties follow these same rules. Rows with the same source, type and target are one relationship; when they carry different properties, one of the rows is kept and which one is not specified. A row that carries properties is kept over one that has none.</p>  |
| <code>CSV</code> | <code>&quot;csv&quot;</code> | <p>Comma-separated, in the widely used bulk-loading dialect: node files carry <code>:ID</code> and <code>:LABEL</code> columns, edge files carry <code>:START_ID</code>, <code>:END_ID</code> and <code>:TYPE</code>. Every other column of an edge file is a relationship property, read by the rules for a node's property columns. A property column may declare its type after a colon (<code>year:int</code>): <code>string</code>, <code>char</code>, <code>int</code>, <code>long</code>, <code>short</code>, <code>byte</code>, <code>float</code>, <code>double</code> or <code>boolean</code>. Unknown or reserved types are refused; <a href="../shapes/ImportMapping.md">ImportMapping</a> says how.</p>  |
