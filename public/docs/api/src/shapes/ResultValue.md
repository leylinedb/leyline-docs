# ResultValue

<p>One value in a query result, as exactly one alternative named for its kind.</p>
<ul>
<li><code>boolean</code>, <code>string</code>: a Cypher boolean or string.</li>
<li><code>integer</code>: a Cypher integer, exact over the whole signed 64-bit range.</li>
<li><code>float</code>: a Cypher float, always finite.</li>
<li><code>list</code>: a Cypher list; its elements are result values.</li>
<li><code>node</code>, <code>relationship</code>: the node or relationship a variable is bound to.</li>
<li><code>path</code>: the node keys and relationships of a path, in the order it walks
them.</li>
</ul>
<p>A Cypher <code>null</code> is never an alternative: it is a JSON <code>null</code> wherever a
value can appear (a row's column, a list element, a property), so those
collections are sparse.</p>
<p>An integer and a float are different alternatives, so <code>1</code> and <code>1.0</code> stay
distinct. A kind of value this version does not return can appear as a new
alternative in a later API version: keep a value whose alternative you do
not recognise instead of failing on it.</p>
<p>Scalar and list values can also be supplied as query parameters. In a
parameter, write integer zero as <code>0</code>: <code>-0</code> is refused as an <code>integer</code> with
<a href="../shapes/ValidationException.md">ValidationException</a> and reason <code>cannotParse</code>. As a <code>float</code>, <code>-0</code> and
<code>-0.0</code> are accepted and keep their sign. The literal <code>-0</code> in query text is
the integer <code>0</code>.</p>

Type: <code>union</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>boolean</code> | <code>boolean</code> | [ResultBoolean](../shapes/ResultBoolean.md) | No | — | — | <p>A boolean.</p>  |
| <code>string</code> | <code>string</code> | [ResultString](../shapes/ResultString.md) | No | — | length: <code>{&quot;max&quot;:5242880,&quot;min&quot;:0}</code> | <p>A string.</p>  |
| <code>integer</code> | <code>integer</code> | [ResultInteger](../shapes/ResultInteger.md) | No | — | range: <code>{&quot;max&quot;:9223372036854775807,&quot;min&quot;:-9223372036854775808}</code> | <p>A signed 64-bit integer.</p>  |
| <code>float</code> | <code>float</code> | [ResultFloat](../shapes/ResultFloat.md) | No | — | range: <code>{&quot;max&quot;:1.7976931348623157e+308,&quot;min&quot;:-1.7976931348623157e+308}</code> | <p>A finite floating-point number.</p>  |
| <code>list</code> | <code>list</code> | [ResultValues](../shapes/ResultValues.md) | No | — | length: <code>{&quot;max&quot;:1048576,&quot;min&quot;:null}</code> | <p>A list of values. Lists can be nested.</p>  |
| <code>node</code> | <code>node</code> | [NodeValue](../shapes/NodeValue.md) | No | — | — | <p>A node.</p>  |
| <code>relationship</code> | <code>relationship</code> | [RelationshipValue](../shapes/RelationshipValue.md) | No | — | — | <p>A relationship.</p>  |
| <code>path</code> | <code>path</code> | [PathValue](../shapes/PathValue.md) | No | — | — | <p>A path.</p>  |

A union carries exactly one member.
