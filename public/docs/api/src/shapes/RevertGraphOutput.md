# RevertGraphOutput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>write</code> | <code>write</code> | [WriteData](../shapes/WriteData.md) | Yes | — | — | <p>The accepted write. <code>queued</code> until the writer applies it; GetWrite reports the generation it published.</p>  |
| <code>readView</code> | <code>readView</code> | [ResolvedGraphReadView](../shapes/ResolvedGraphReadView.md) | Yes | — | — | <p>The exact commit the revert publishes again.</p>  |
