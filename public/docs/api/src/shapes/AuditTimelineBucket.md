# AuditTimelineBucket

<p>The number of matching audit events in one time interval.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>from</code> | <code>from</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>The inclusive start of this time interval.</p>  |
| <code>to</code> | <code>to</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>The exclusive end of this time interval.</p>  |
| <code>succeeded</code> | <code>succeeded</code> | [Count](../shapes/Count.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Matching calls that succeeded.</p>  |
| <code>denied</code> | <code>denied</code> | [Count](../shapes/Count.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Matching calls denied for lack of permission.</p>  |
| <code>failed</code> | <code>failed</code> | [Count](../shapes/Count.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Matching calls that failed after authorization.</p>  |
