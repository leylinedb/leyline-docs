# LabelName

<p>A node label — the <code>Work</code> in <code>MATCH (n:Work)</code>.</p>
<p>Same rules as a property name, because both have to be writable in a query:
a label you could not name in Cypher would be a label you could never ask
for.</p>

Type: <code>string</code>.

Constraints: length: <code>{&quot;max&quot;:63,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z][A-Za-z0-9_]{0,62}$&quot;</code>.
