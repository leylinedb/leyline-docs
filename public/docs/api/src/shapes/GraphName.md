# GraphName

<p>A graph's display name, unique within its organization without regard
to case. Names can contain spaces, punctuation, and Unicode characters,
but no control characters or leading or trailing whitespace.
Change a name with <a href="../operations/API_UpdateGraph.md">UpdateGraph</a>; requests identify graphs by their ID.</p>

Type: <code>string</code>.

Constraints: length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\s\\x00-\\x1F\\x7F-\\x9F]([^\\x00-\\x1F\\x7F-\\x9F]*[^\\s\\x00-\\x1F\\x7F-\\x9F])?$&quot;</code>.
