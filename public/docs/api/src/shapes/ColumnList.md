# ColumnList

<p>Result column names in the order used by each row.</p>
<p>A column named with <code>AS</code> has that name. Without <code>AS</code>, the name comes from
the item and is not always the text you wrote:</p>
<ul>
<li>Function names and spacing are normalized: <code>TOUPPER( n.name )</code> is named
<code>toUpper(n.name)</code>.</li>
<li>A literal is written in one form: <code>1e1</code> is named <code>10.0</code>. A very large or
very small float is written in full, so a name can be much longer than
the statement.</li>
<li>Parentheses around arithmetic are left out: <code>(n.a + 1) * 2</code> is named
<code>n.a + 1 * 2</code>, although the value follows your parentheses.</li>
<li>Every <code>CASE</code> expression is named <code>case</code>.</li>
</ul>
<p>Names are not necessarily unique. Read values by position, and use <code>AS</code> to
choose distinct names.</p>

Type: <code>list</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>member</code> | <code>member</code> | [ResultColumnName](../shapes/ResultColumnName.md) | No | — | length: <code>{&quot;max&quot;:5242880,&quot;min&quot;:1}</code> |  |

Constraints: length: <code>{&quot;max&quot;:1000,&quot;min&quot;:0}</code>.
