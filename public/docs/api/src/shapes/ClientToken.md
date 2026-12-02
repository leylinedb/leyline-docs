# ClientToken

<p>A token identifying one logical change.</p>
<p>Reuse the token and identical inputs after a lost or timed-out response
to get the original outcome instead of applying the change twice. A token
is recognised for at least eight hours, and perhaps longer, unless the
operation's own text states a shorter window; that text then says what a
retry after it gets. Otherwise a retry after the window is a new request.
The same token with a different request is refused with the reason
<code>clientTokenMismatch</code>. Once the resource a token created is gone, the
token is free: a retry with it, whatever its input, is a new request.
Use a new token for each
new logical change, even after the retry window ends.
Generated clients supply a UUID when this field is omitted.
Each operation's own text says what a retry returns.</p>

Type: <code>string</code>.

Constraints: length: <code>{&quot;max&quot;:128,&quot;min&quot;:8}</code>; pattern: <code>&quot;^[A-Za-z0-9._-]+$&quot;</code>.
