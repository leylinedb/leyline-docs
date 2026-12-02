# MetricPeriodSeconds

<p>The width of one period, in seconds: <code>300</code> (five minutes) or <code>3600</code> (one
hour). No other value is accepted.</p>
<p>Traffic is kept for 90 days at five-minute resolution, and an hourly
period is the sum of the five-minute periods in it. One request may cover
up to 7 days of five-minute periods, or all 90 days of hourly ones, as the
window asked for: widening it to whole periods is not counted.</p>

Type: <code>integer</code>.

Constraints: range: <code>{&quot;max&quot;:3600,&quot;min&quot;:300}</code>.
