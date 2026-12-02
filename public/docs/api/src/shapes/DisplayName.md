# DisplayName

<p>A person's name, as they are shown to other members. No control
characters or URL punctuation (period, colon, slash, backslash, at sign).</p>

Type: <code>string</code>.

Constraints: length: <code>{&quot;max&quot;:200,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\x00-\\x1F\\x7F-\\x9F.:/\\\\@]+$&quot;</code>.
