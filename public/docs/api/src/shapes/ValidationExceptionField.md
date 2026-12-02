# ValidationExceptionField

<p>One input field that failed validation.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>name</code> | <code>name</code> | [ValidationFieldName](../shapes/ValidationFieldName.md) | Yes | — | length: <code>{&quot;max&quot;:256,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9_./\\[\\]-]+$&quot;</code> | <p>A <code>/</code>-separated path of member names, list indexes and map keys, for example <code>policy/enabled/retentionSeconds</code> or <code>files/2/name</code>.</p>  |
| <code>message</code> | <code>message</code> | [ErrorMessage](../shapes/ErrorMessage.md) | Yes | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code> | <p>Why this field was rejected.</p>  |
