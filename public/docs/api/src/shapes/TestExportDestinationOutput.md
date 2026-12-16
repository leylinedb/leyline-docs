# TestExportDestinationOutput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>accessible</code> | <code>accessible</code> | [ExportDestinationAccessible](../shapes/ExportDestinationAccessible.md) | Yes | — | — | <p>Whether the destination passed every check, including cleanup.</p>  |
| <code>failedStep</code> | <code>failedStep</code> | [ExportDestinationTestStep](../shapes/ExportDestinationTestStep.md) | No | — | — | <p>The step that did not pass, when the destination is inaccessible.</p>  |
| <code>failureReason</code> | <code>failureReason</code> | [ExportDestinationTestFailureReason](../shapes/ExportDestinationTestFailureReason.md) | No | — | — | <p>What prevented the check from completing.</p>  |
| <code>awsErrorCode</code> | <code>awsErrorCode</code> | [AwsErrorCode](../shapes/AwsErrorCode.md) | No | — | length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[A-Za-z0-9.]{1,64}$&quot;</code> | <p>The error code AWS returned, when available.</p>  |
