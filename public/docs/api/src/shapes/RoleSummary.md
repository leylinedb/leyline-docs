# RoleSummary

<p>One entry in the role catalogue: what a role is for, where it may be
bound, who may hold it, who may hand it out, and what it permits.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>role</code> | <code>role</code> | [Role](../shapes/Role.md) | Yes | — | — | <p>The stable product role identifier.</p>  |
| <code>description</code> | <code>description</code> | [RoleDescription](../shapes/RoleDescription.md) | Yes | — | length: <code>{&quot;max&quot;:512,&quot;min&quot;:1}</code> | <p>One sentence on what the role is for, written for a role picker.</p>  |
| <code>scopeTypes</code> | <code>scopeTypes</code> | [RoleScopeTypeList](../shapes/RoleScopeTypeList.md) | Yes | — | length: <code>{&quot;max&quot;:5,&quot;min&quot;:1}</code> | <p>The scope types a binding carrying this role may use, in the order <code>RoleScopeType</code> declares them. A role never spans both organization and graph scopes.</p>  |
| <code>principalTypes</code> | <code>principalTypes</code> | [PrincipalTypeList](../shapes/PrincipalTypeList.md) | Yes | — | length: <code>{&quot;max&quot;:3,&quot;min&quot;:1}</code> | <p>Which kinds of principal may hold the role. Some administrative roles are for people only.</p>  |
| <code>assignableBy</code> | <code>assignableBy</code> | [RoleAssigner](../shapes/RoleAssigner.md) | Yes | — | — | <p>The least role a caller needs in order to assign or remove this role.</p>  |
| <code>actions</code> | <code>actions</code> | [AuthorizationActionList](../shapes/AuthorizationActionList.md) | Yes | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:null}</code> | <p>Actions this role can grant across its supported scopes, using the same names as <code>allowedActions</code> in capability discovery. The action's target must be within the binding's scope. For example, <code>graphAdmin</code> grants <code>graph:create</code> only when bound at <code>allGraphs</code> scope.</p>  |
