# GetImportConnectorOutput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>principalArn</code> | <code>principalArn</code> | [IamRoleArn](../shapes/IamRoleArn.md) | Yes | — | length: <code>{&quot;max&quot;:606,&quot;min&quot;:32}</code>; pattern: <code>&quot;^arn:aws:iam::[0-9]{12}:role/([!-~]{1,510}/)?[A-Za-z0-9+=,.@_-]{1,64}$&quot;</code> | <p>The Leyline IAM role your import-source role must trust.</p>  |
| <code>externalId</code> | <code>externalId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The <code>sts:ExternalId</code> your trust policy must require.</p>  |
| <code>trustPolicy</code> | <code>trustPolicy</code> | [IamPolicyJson](../shapes/IamPolicyJson.md) | Yes | — | length: <code>{&quot;max&quot;:6144,&quot;min&quot;:2}</code> | <p>A trust policy document for your role, as JSON.</p>  |
| <code>readPolicy</code> | <code>readPolicy</code> | [IamPolicyJson](../shapes/IamPolicyJson.md) | Yes | — | length: <code>{&quot;max&quot;:6144,&quot;min&quot;:2}</code> | <p>A permissions policy granting the listing and reads an import needs, with <code>BUCKET</code> and <code>PREFIX</code> placeholders, as JSON.</p>  |
