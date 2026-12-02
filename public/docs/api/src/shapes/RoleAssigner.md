# RoleAssigner

<p>Who may assign a role. An owner can do everything an access admin can.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>ACCESS_ADMIN</code> | <code>&quot;accessAdmin&quot;</code> | <p>An access admin or an owner.</p>  |
| <code>OWNER</code> | <code>&quot;owner&quot;</code> | <p>Only an organization owner. Roles assignable only by an owner also cannot be carried by an invitation.</p>  |
