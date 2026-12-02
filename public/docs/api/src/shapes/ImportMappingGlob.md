# ImportMappingGlob

<p>A file-name glob. An asterisk matches any sequence of characters,
including path separators. At most four asterisks are allowed.</p>

Type: <code>string</code>.

Constraints: length: <code>{&quot;max&quot;:300,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9._/-]*(\\*[A-Za-z0-9._/-]*){0,4}$&quot;</code>.
