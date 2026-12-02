# LimitRefusals

<p>How many requests one limit refused. See <code>refusalsByLimit</code> in
<a href="../shapes/MetricPeriod.md">MetricPeriod</a> and <a href="../shapes/MetricTotals.md">MetricTotals</a>.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>quotaCode</code> | <code>quotaCode</code> | [QuotaCode](../shapes/QuotaCode.md) | Yes | — | — | <p>The limit that refused them: the <code>quotaCode</code> of their error.</p>  |
| <code>count</code> | <code>count</code> | [Count](../shapes/Count.md) | Yes | — | range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code> | <p>The requests it refused.</p>  |
