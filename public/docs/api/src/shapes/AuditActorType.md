# AuditActorType

<p>What kind of caller made an audited call.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>USER</code> | <code>&quot;user&quot;</code> | <p>A person, signed in to the console or through their own credentials.</p>  |
| <code>API_KEY</code> | <code>&quot;apiKey&quot;</code> | <p>A retired API key principal, retained for historical records and deletion.</p>  |
| <code>SERVICE</code> | <code>&quot;service&quot;</code> | <p>Leyline itself, acting on its own after a report from a trusted party: for example <code>github-secret-scanning</code> revoking a key that GitHub found in a public repository. Never a caller you can authenticate as or assign a role to.</p>  |
| <code>SERVICE_ACCOUNT</code> | <code>&quot;serviceAccount&quot;</code> | <p>A service account acting through one of its credentials.</p>  |
