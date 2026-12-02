# GraphImportSummary

<p>A summary of recent import activity. It can lag changes. An absent or
pending summary does not establish that the graph has no imports.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>status</code> | <code>status</code> | [ImportSummaryStatus](../shapes/ImportSummaryStatus.md) | Yes | — | — | <p>Whether the summary is available.</p>  |
| <code>observedAt</code> | <code>observedAt</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>When import activity was observed.</p>  |
| <code>active</code> | <code>active</code> | [ActiveImportSummaryList](../shapes/ActiveImportSummaryList.md) | Yes | — | length: <code>{&quot;max&quot;:3,&quot;min&quot;:null}</code> | <p>Up to three active imports.</p>  |
| <code>moreActive</code> | <code>moreActive</code> | [Truncated](../shapes/Truncated.md) | Yes | — | — | <p>Whether additional active imports are omitted.</p>  |
| <code>latestTerminal</code> | <code>latestTerminal</code> | [ImportSummary](../shapes/ImportSummary.md) | No | — | — | <p>The latest completed, failed, or cancelled import, when observed.</p>  |
| <code>attentionImport</code> | <code>attentionImport</code> | [ImportSummary](../shapes/ImportSummary.md) | No | — | — | <p>The import selected as needing attention, when any.</p>  |
