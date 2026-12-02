# IamRoleArn

<p>An IAM role ARN: an optional path of at most 512 characters and a role
name of at most 64.</p>

Type: <code>string</code>.

Constraints: length: <code>{&quot;max&quot;:606,&quot;min&quot;:32}</code>; pattern: <code>&quot;^arn:aws:iam::[0-9]{12}:role/([!-~]{1,510}/)?[A-Za-z0-9+=,.@_-]{1,64}$&quot;</code>.
