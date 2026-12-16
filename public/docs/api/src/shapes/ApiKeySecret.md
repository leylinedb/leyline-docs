# ApiKeySecret

<p>The secret half of an API key. Send it as <code>Authorization: Bearer &lt;key&gt;</code>.
<code>Authorization: &lt;key&gt;</code> is also supported. The SDKs use <code>Bearer</code>.</p>
<p>A key has 37 characters. It starts with <code>ley_</code>, followed by 26 Crockford
base32 characters and a 7-character CRC-32 checksum encoded in the same
alphabet. The alphabet is uppercase and leaves out <code>I</code>, <code>L</code>, <code>O</code> and <code>U</code>.
The <code>ley_</code> prefix and this layout are fixed, so secret
scanners can match a leaked key; treat the rest as opaque. Never build a key
yourself: only <a href="../operations/API_CreateServiceAccountApiKey.md">CreateServiceAccountApiKey</a> issues one.</p>
<p>Returned once, by <a href="../operations/API_CreateServiceAccountApiKey.md">CreateServiceAccountApiKey</a>, and never again. Treat it like a
password: store it somewhere secrets belong, and keep it out of source
control, logs and error reports.</p>

Type: <code>string</code>.

**Sensitive:** avoid logging this value.

Constraints: length: <code>{&quot;max&quot;:200,&quot;min&quot;:20}</code>.
