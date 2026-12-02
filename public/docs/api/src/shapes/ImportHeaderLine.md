# ImportHeaderLine

<p>A header in the Neo4j bulk-load format, up to 1,024 characters.
Tabs are allowed; line breaks and other control characters are not.</p>

Type: <code>string</code>.

Constraints: length: <code>{&quot;max&quot;:1024,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\x00-\\x08\\x0A-\\x1F\\x7F]+$&quot;</code>.
