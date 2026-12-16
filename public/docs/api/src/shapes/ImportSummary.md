# ImportSummary

<p>An import's status and recent activity, without file details or
upload URLs. Use <a href="../operations/API_GetImport.md">GetImport</a> for the full job.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>id</code> | <code>id</code> | [ImportId](../shapes/ImportId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^j_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The service-assigned import identifier.</p>  |
| <code>graphId</code> | <code>graphId</code> | [GraphId](../shapes/GraphId.md) | Yes | — | length: <code>{&quot;max&quot;:36,&quot;min&quot;:28}</code>; pattern: <code>&quot;^g_[0-9a-hjkmnp-tv-z]{26}(_([a-z]{3}-)?[a-z]{3})?$&quot;</code> | <p>The service-assigned graph identifier.</p>  |
| <code>status</code> | <code>status</code> | [ImportStatus](../shapes/ImportStatus.md) | Yes | — | — | <p>The import's current state.</p>  |
| <code>phase</code> | <code>phase</code> | [ImportPhase](../shapes/ImportPhase.md) | No | — | — | <p>The stage of a running import. Present only while <code>running</code>.</p>  |
| <code>failureReason</code> | <code>failureReason</code> | [ImportFailureReason](../shapes/ImportFailureReason.md) | No | — | — | <p>Why the import failed, if applicable.</p>  |
| <code>attention</code> | <code>attention</code> | [NeedsAttention](../shapes/NeedsAttention.md) | Yes | — | — | <p>Whether this import needs action.</p>  |
| <code>attentionReason</code> | <code>attentionReason</code> | [ImportAttention](../shapes/ImportAttention.md) | Yes | — | — | <p>Why the import needs attention.</p>  |
| <code>createdAt</code> | <code>createdAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When the import was reserved.</p>  |
| <code>updatedAt</code> | <code>updatedAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When the import last changed: it was reserved, started, cancelled or ended, or the build reached a stage or recorded progress.</p>  |
