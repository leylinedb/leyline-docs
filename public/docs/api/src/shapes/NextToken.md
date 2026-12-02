# NextToken

<p>An opaque continuation token. Pass it unchanged into the next request,
keeping the same filters and other inputs as the operation requires.
Continue until a response omits <code>nextToken</code>, even after a short or empty
page.</p>
<p>Listing tokens normally expire after 24 hours. Interactive <code>keyset</code>
query tokens expire 15 minutes after the first page. Result availability
can also end when the underlying job result expires.
Start again without a token after expiry.</p>

Type: <code>string</code>.

Constraints: length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9_.-]+$&quot;</code>.
