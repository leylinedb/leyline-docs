# GraphBackupRegionalCopy

<p>The status of a backup copy in one additional region.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>region</code> | <code>region</code> | [GraphHomeRegion](../shapes/GraphHomeRegion.md) | Yes | — | — | <p>The destination region of this copy.</p>  |
| <code>status</code> | <code>status</code> | [GraphBackupRegionalCopyStatus](../shapes/GraphBackupRegionalCopyStatus.md) | Yes | — | — | <p>Whether the regional copy is available for recovery.</p>  |
| <code>lastFailedAt</code> | <code>lastFailedAt</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>When a copy attempt last failed, if recorded.</p>  |
