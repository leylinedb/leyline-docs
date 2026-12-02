# GraphId

<p>The service-assigned identifier of a graph. It remains unchanged for
the graph's lifetime and is never reused after deletion.
Treat the complete value as opaque.</p>

Type: <code>string</code>.

Constraints: length: <code>{&quot;max&quot;:36,&quot;min&quot;:28}</code>; pattern: <code>&quot;^g_[0-9a-hjkmnp-tv-z]{26}(_([a-z]{3}-)?[a-z]{3})?$&quot;</code>.
