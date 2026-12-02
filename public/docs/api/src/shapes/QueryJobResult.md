# QueryJobResult

<p>A successful job's result: either a node property written to the graph
or paginated rows available until their expiration.</p>

Type: <code>union</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>nodeProperty</code> | <code>nodeProperty</code> | [QueryJobNodePropertyResult](../shapes/QueryJobNodePropertyResult.md) | No | — | — | <p>A property column attached to every applicable node in the graph.</p>  |
| <code>rows</code> | <code>rows</code> | [QueryJobRowsResult](../shapes/QueryJobRowsResult.md) | No | — | — | <p>Immutable paginated rows available until expiresAt.</p>  |

A union carries exactly one member.
