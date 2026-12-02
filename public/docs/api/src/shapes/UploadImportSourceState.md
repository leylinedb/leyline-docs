# UploadImportSourceState

<p>The state of an upload import's files.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>files</code> | <code>files</code> | [ImportFileStateList](../shapes/ImportFileStateList.md) | Yes | — | length: <code>{&quot;max&quot;:500,&quot;min&quot;:null}</code> | <p>One entry per declared file, in the order declared.</p>  |
