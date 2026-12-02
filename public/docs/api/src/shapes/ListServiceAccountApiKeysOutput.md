# ListServiceAccountApiKeysOutput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>apiKeys</code> | <code>apiKeys</code> | [ServiceAccountApiKeyList](../shapes/ServiceAccountApiKeyList.md) | Yes | — | length: <code>{&quot;max&quot;:100,&quot;min&quot;:null}</code> | <p>Credential metadata returned on this page.</p>  |
| <code>total</code> | <code>total</code> | [ListTotal](../shapes/ListTotal.md) | Yes | — | — | <p>Matching credential count, subject to the returned accuracy.</p>  |
| <code>nextToken</code> | <code>nextToken</code> | [NextToken](../shapes/NextToken.md) | No | — | length: <code>{&quot;max&quot;:2048,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9_.-]+$&quot;</code> | <p>Present when more results remain.</p>  |
