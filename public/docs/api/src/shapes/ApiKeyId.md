# ApiKeyId

<p>The service-assigned identifier of an API key. Use it to manage the key
and identify it in audit records. Treat it as opaque; it is separate from
the secret used to authenticate.</p>

Type: <code>string</code>.

Constraints: length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^k_[0-9a-hjkmnp-tv-z]{26}$&quot;</code>.
