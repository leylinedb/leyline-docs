# IndexBuildPhase

<p>How far along a running index build is.</p>
<p>Present only while <code>status</code> is <code>creating</code>. Reported as a named stage rather
than a percentage, because a percentage would imply more precision than
exists — except during <code>build</code>, which reports real counts.</p>
<p>This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>PLAN</code> | <code>&quot;plan&quot;</code> | <p>Working out how to divide the work. Brief.</p>  |
| <code>BUILD</code> | <code>&quot;build&quot;</code> | <p>The bulk of the work. <code>slicesCompleted</code> and <code>slicesTotal</code> track it.</p>  |
| <code>COMMIT</code> | <code>&quot;commit&quot;</code> | <p>Making the finished index available. Brief.</p>  |
