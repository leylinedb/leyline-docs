# PrincipalPolicyData

<p>The policy known to this version. Missing sections set no rule of that kind.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>serviceAccounts</code> | <code>serviceAccounts</code> | [ServiceAccountCredentialPolicy](../shapes/ServiceAccountCredentialPolicy.md) | No | — | — | <p>The configured credential rules, if any are known.</p>  |
| <code>updatedAt</code> | <code>updatedAt</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>When the rules changed. Absent when historical time is unknown.</p>  |
| <code>updatedBy</code> | <code>updatedBy</code> | [AuditActor](../shapes/AuditActor.md) | No | — | — | <p>The recorded actor, when trustworthy historical attribution is available.</p>  |
