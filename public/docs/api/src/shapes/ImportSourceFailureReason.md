# ImportSourceFailureReason

<p>Which step of reading an S3 source was refused. Branch on this, never on
a message.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>CONNECTOR_UNAVAILABLE</code> | <code>&quot;connectorUnavailable&quot;</code> | <p>Leyline's own connector could not be used. Nothing on your side needs to change; retry, and contact support if it repeats.</p>  |
| <code>ROLE_NOT_ASSUMABLE</code> | <code>&quot;roleNotAssumable&quot;</code> | <p>Leyline's connector could not assume <code>roleArn</code> with your organization id as the external id. Check the role's trust policy against GetImportConnector.</p>  |
| <code>LISTING_REFUSED</code> | <code>&quot;listingRefused&quot;</code> | <p>The role was assumed, but listing the bucket under the prefix was refused or failed; <code>awsErrorCode</code> says how. Check the role's read policy, the bucket name and its region.</p>  |
| <code>EXTERNAL_ID_NOT_REQUIRED</code> | <code>&quot;externalIdNotRequired&quot;</code> | <p>The role can also be assumed with an external id other than your organization id, so it would open for any organization. Require <code>sts:ExternalId</code> equal to the external id GetImportConnector gives you in the role's trust policy.</p>  |
| <code>TOO_MANY_OBJECTS</code> | <code>&quot;tooManyObjects&quot;</code> | <p>The prefix holds more objects than one import reads, or lists more keys than one request examines: empty keys count toward that bound.</p>  |
| <code>TOO_MANY_BYTES</code> | <code>&quot;tooManyBytes&quot;</code> | <p>The prefix holds more bytes than one import reads.</p>  |
