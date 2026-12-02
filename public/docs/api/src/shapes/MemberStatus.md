# MemberStatus

<p>Whether a member can use the organization.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>ACTIVE</code> | <code>&quot;active&quot;</code> | <p>Can sign in and act, subject to their role bindings.</p>  |
| <code>SUSPENDED</code> | <code>&quot;suspended&quot;</code> | <p>Retained as a member, but refused on every call. Reversible.</p>  |
| <code>REMOVED</code> | <code>&quot;removed&quot;</code> | <p>No longer a member.</p>  |
