# ImportJobData

<p>One import job.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>id</code> | <code>id</code> | [ImportId](../shapes/ImportId.md) | Yes | — | length: <code>{&quot;max&quot;:28,&quot;min&quot;:28}</code>; pattern: <code>&quot;^j_[0-9a-hjkmnp-tv-z]{26}$&quot;</code> | <p>The service-assigned import identifier.</p>  |
| <code>status</code> | <code>status</code> | [ImportStatus](../shapes/ImportStatus.md) | Yes | — | — | <p>The import's current state.</p>  |
| <code>format</code> | <code>format</code> | [ImportFormat](../shapes/ImportFormat.md) | Yes | — | — | <p>The source file format.</p>  |
| <code>csv</code> | <code>csv</code> | [CsvOptions](../shapes/CsvOptions.md) | No | — | — | <p>How CSV files are cut into fields, as you declared them. Absent when you declared nothing; the delimiter detected for each file is not reported.</p>  |
| <code>mappings</code> | <code>mappings</code> | [ImportMappingList](../shapes/ImportMappingList.md) | No | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:null}</code> | <p>The file mappings this import was created with.</p>  |
| <code>phase</code> | <code>phase</code> | [ImportPhase](../shapes/ImportPhase.md) | No | — | — | <p>Which stage the build has reached. Present only while <code>running</code>.</p>  |
| <code>counts</code> | <code>counts</code> | [ImportCounts](../shapes/ImportCounts.md) | No | — | — | <p>What has been counted so far. Absent until the build has counted its first lines or nodes, and kept once the import has ended.</p>  |
| <code>failureReason</code> | <code>failureReason</code> | [ImportFailureReason](../shapes/ImportFailureReason.md) | No | — | — | <p>Why the import failed. Present only with <code>failed</code>.</p>  |
| <code>source</code> | <code>source</code> | [ImportSourceState](../shapes/ImportSourceState.md) | Yes | — | — | <p>Where the import reads its files from, with the state of that source.</p>  |
| <code>createdAt</code> | <code>createdAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When the import was reserved.</p>  |
| <code>updatedAt</code> | <code>updatedAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When the import last changed: it was reserved, started, cancelled or ended, or the build reached a stage or recorded progress.</p>  |
| <code>usageOutcome</code> | <code>usageOutcome</code> | [JobUsageOutcome](../shapes/JobUsageOutcome.md) | No | — | — | <p>How the import's metered work ended. Present when the import recorded a charge: it failed on the customer's source or content, or it was cancelled. Absent for an import that succeeded, and for one stopped by a fault of the platform.</p>  |
| <code>billedSourceBytes</code> | <code>billedSourceBytes</code> | [ByteCount](../shapes/ByteCount.md) | No | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>Source bytes metered for the map work the import finished before it stopped. Present with <code>usageOutcome</code>.</p>  |
| <code>generation</code> | <code>generation</code> | [GraphGeneration](../shapes/GraphGeneration.md) | No | — | range: <code>{&quot;max&quot;:9007199254740991,&quot;min&quot;:0}</code> | <p>The generation the import published. Present once the import is done. Pass it as <code>readView.atLeastGeneration</code> to read the imported data.</p>  |
