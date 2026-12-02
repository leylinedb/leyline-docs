# StoppedStatements

<p>Statements stopped by a limit of their own, by which one.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>timedOut</code> | <code>timedOut</code> | [Count](../shapes/Count.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Statements stopped for using their whole time budget. They did not finish, so a write among them was not applied.</p>  |
| <code>exceeded</code> | <code>exceeded</code> | [Count](../shapes/Count.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Statements stopped because the work crossed a bound a statement may not, such as the row limit.</p>  |
