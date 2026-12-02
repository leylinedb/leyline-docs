# ResourceQuota

<p>Current resource utilization and the effective admission limit. Usage may
temporarily exceed a lowered limit; existing resources are not removed.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>used</code> | <code>used</code> | [Count](../shapes/Count.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>The number of resources currently counted against the limit.</p>  |
| <code>limit</code> | <code>limit</code> | [Count](../shapes/Count.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>The effective resource limit.</p>  |
