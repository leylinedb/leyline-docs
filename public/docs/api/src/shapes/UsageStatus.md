# UsageStatus

<p>Whether a day's usage of a meter can still change.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>SETTLED</code> | <code>&quot;settled&quot;</code> | <p>Settled: the quantity for this meter on this day does not change.</p>  |
| <code>PROVISIONAL</code> | <code>&quot;provisional&quot;</code> | <p>Usage recorded so far. More may still arrive, so the figure can grow (or, for a reconciled meter, be corrected); today is always provisional.</p>  |
