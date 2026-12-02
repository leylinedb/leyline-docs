# RestoreCarried

<p>What a restore carried from its source graph onto the new one, beyond
the data.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>policy</code> | <code>policy</code> | [Carried](../shapes/Carried.md) | Yes | — | — | <p>The source history's retention policy, recorded as the new graph's first policy. History sources only; a backup carries none.</p>  |
