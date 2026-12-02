# StartAuditSearchInput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>occurredAfter</code> | <code>occurredAfter</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>The inclusive start of the search range. Defaults to 24 hours before occurredBefore.</p>  |
| <code>occurredBefore</code> | <code>occurredBefore</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>The exclusive end of the search range. Defaults to the current time.</p>  |
| <code>actorType</code> | <code>actorType</code> | [AuditActorType](../shapes/AuditActorType.md) | No | — | — | <p>Match calls made by this actor type.</p>  |
| <code>actorId</code> | <code>actorId</code> | [AuditActorId](../shapes/AuditActorId.md) | No | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$&quot;</code> | <p>Match calls made by this user, API key, or service actor.</p>  |
| <code>actorText</code> | <code>actorText</code> | [AuditText](../shapes/AuditText.md) | No | — | length: <code>{&quot;max&quot;:320,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\x00-\\x1F\\x7F-\\x9F]+$&quot;</code> | <p>Match text in the actor name recorded with each event.</p>  |
| <code>actions</code> | <code>actions</code> | [AuditActionList](../shapes/AuditActionList.md) | No | — | length: <code>{&quot;max&quot;:20,&quot;min&quot;:1}</code> | <p>Match any of these operation names.</p>  |
| <code>resourceType</code> | <code>resourceType</code> | [ResourceType](../shapes/ResourceType.md) | No | — | — | <p>Match this type on either the recorded target or the authorization scope. When an identifier is also supplied, both must match the same resource.</p>  |
| <code>resourceId</code> | <code>resourceId</code> | [AuditResourceId](../shapes/AuditResourceId.md) | No | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^([*]&#124;[A-Za-z0-9][A-Za-z0-9._-]{0,63})$&quot;</code> | <p>Match this identifier on either the recorded target or the authorization scope.</p>  |
| <code>resourceText</code> | <code>resourceText</code> | [AuditText](../shapes/AuditText.md) | No | — | length: <code>{&quot;max&quot;:320,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\x00-\\x1F\\x7F-\\x9F]+$&quot;</code> | <p>Match text in either the target or scope label or identifier.</p>  |
| <code>outcomes</code> | <code>outcomes</code> | [AuditOutcomeList](../shapes/AuditOutcomeList.md) | No | — | length: <code>{&quot;max&quot;:3,&quot;min&quot;:1}</code> | <p>Match any of these call outcomes.</p>  |
| <code>exclude</code> | <code>exclude</code> | [AuditSearchExclusionList](../shapes/AuditSearchExclusionList.md) | No | — | length: <code>{&quot;max&quot;:20,&quot;min&quot;:1}</code> | <p>Typed matches to remove. Each member is negated as a group, so <code>{ "actions": ["GetAuditSearch"] }</code> excludes every poll while <code>{ "actions": ["GetAuditSearch"], "outcomes": ["succeeded"] }</code> excludes successful polls but preserves denied and failed ones.</p>  |
| <code>requestId</code> | <code>requestId</code> | [RequestId](../shapes/RequestId.md) | No | — | length: <code>{&quot;max&quot;:128,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[!-~]+$&quot;</code> | <p>Match exactly the id returned with a response and written into its audit event.</p>  |
| <code>bucketSizeSeconds</code> | <code>bucketSizeSeconds</code> | [AuditBucketSizeSeconds](../shapes/AuditBucketSizeSeconds.md) | No | — | range: <code>{&quot;max&quot;:604800,&quot;min&quot;:60}</code> | <p>Also calculate filter-consistent timeline buckets. Omit it when only event pages and the exact total are needed.</p>  |
| <code>clientToken</code> | <code>clientToken</code> | [ClientToken](../shapes/ClientToken.md) | No | — | length: <code>{&quot;max&quot;:128,&quot;min&quot;:8}</code>; pattern: <code>&quot;^[A-Za-z0-9._-]+$&quot;</code> | <p>A token for this logical request. Generated clients supply one when omitted. Reuse the same token and inputs when retrying a lost response.</p>  |
