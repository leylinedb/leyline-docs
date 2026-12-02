# CreateGraphBackupScheduleOutput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>schedule</code> | <code>schedule</code> | [GraphBackupScheduleData](../shapes/GraphBackupScheduleData.md) | Yes | — | — | <p>The backup schedule's current configuration and state.</p>  |
| <code>location</code> | <code>location</code> | [ResourceLocation](../shapes/ResourceLocation.md) | Yes | — | length: <code>{&quot;max&quot;:512,&quot;min&quot;:1}</code> | <p>The created resource's URL path, also returned in the Location header.</p>  |
