# MaxResults

<p>The most results to return in one page.</p>
<p>This is a ceiling, not a target. A page may contain fewer results than you
asked for — including none at all — and still be followed by a <code>nextToken</code>
with more to come. Keep paging until a response omits the token; do not
stop at the first short page.</p>

Type: <code>integer</code>.

Constraints: range: <code>{&quot;max&quot;:100,&quot;min&quot;:1}</code>.
