# IndexFailureReason

<p>Why an index build stopped. Branch on this, never on a message.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>LIMIT_EXCEEDED</code> | <code>&quot;limitExceeded&quot;</code> | <p>The graph's data exceeds a bound of this index: a value too wide for the index format, or a full-text index past its size limits. Change the data or the declaration, then declare the index again.</p>  |
| <code>INVALID_DEFINITION</code> | <code>&quot;invalidDefinition&quot;</code> | <p>The declaration cannot be built on this graph: it conflicts with another index, or asks for something this index type does not support. Drop it and declare a different one.</p>  |
| <code>BUILD_INCOMPLETE</code> | <code>&quot;buildIncomplete&quot;</code> | <p>The graph was restored from a backup, or reverted to a state, captured before this index's build completed. Declare the index again.</p>  |
| <code>INSUFFICIENT_BALANCE</code> | <code>&quot;insufficientBalance&quot;</code> | <p>The graph grew while the index was building, and the organization's available balance does not cover the storage the larger index can cost. Add funds, then declare the index again.</p>  |
| <code>INTERNAL_ERROR</code> | <code>&quot;internalError&quot;</code> | <p>Something on the platform's side. Declare the index again to retry; if it repeats, contact support.</p>  |
