# CreateImportInput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>organizationId</code> | <code>organizationId</code> | [OrganizationId](../shapes/OrganizationId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^o_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The organization that owns the requested resources.</p>  |
| <code>graphId</code> | <code>graphId</code> | [GraphId](../shapes/GraphId.md) | Yes | — | length: <code>{&quot;max&quot;:36,&quot;min&quot;:28}</code>; pattern: <code>&quot;^g_[0-9a-hjkmnp-tv-z]{26}(_([a-z]{3}-)?[a-z]{3})?$&quot;</code> | <p>The service-assigned graph identifier.</p>  |
| <code>format</code> | <code>format</code> | [ImportFormat](../shapes/ImportFormat.md) | Yes | — | — | <p>The format of every file in this import.</p>  |
| <code>csv</code> | <code>csv</code> | [CsvOptions](../shapes/CsvOptions.md) | No | — | — | <p>How CSV files are cut into fields. Omit to have the delimiter detected per file.</p>  |
| <code>mappings</code> | <code>mappings</code> | [ImportMappingList](../shapes/ImportMappingList.md) | No | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:null}</code> | <p>Per-file headers, labels and types, by glob. Files no mapping matches are read with their own first line as the header.</p>  |
| <code>source</code> | <code>source</code> | [ImportSource](../shapes/ImportSource.md) | Yes | — | — | <p>Where the import reads its files from: <code>upload</code> to send them yourself, or <code>s3</code> to read a prefix in your own S3 bucket. Declare exactly one.</p>  |
| <code>clientToken</code> | <code>clientToken</code> | [ClientToken](../shapes/ClientToken.md) | No | — | length: <code>{&quot;max&quot;:128,&quot;min&quot;:8}</code>; pattern: <code>&quot;^[A-Za-z0-9._-]+$&quot;</code> | <p>Stable token for this logical reservation attempt. Generated clients populate it when omitted.</p>  |
