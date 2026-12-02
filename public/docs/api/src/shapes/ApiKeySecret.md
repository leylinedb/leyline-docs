# ApiKeySecret

<p>The secret half of an API key. Send it as a bearer token.</p>
<p>Returned once, by <a href="../operations/API_CreateServiceAccountApiKey.md">CreateServiceAccountApiKey</a>, and never again. Treat it like a
password: store it somewhere secrets belong, and keep it out of source
control, logs and error reports.</p>

Type: <code>string</code>.

**Sensitive:** avoid logging this value.

Constraints: length: <code>{&quot;max&quot;:200,&quot;min&quot;:20}</code>.
