# MeterMilliUnits

<p>How much of a meter was used, in thousandths of its <code>unit</code>, rounded down
and never negative. This is the scale of a rate tier's <code>upToMilliUnits</code>, so
a quantity compares to a tier ceiling exactly: 2,500 on a <code>GB-month</code> meter
is two and a half gigabyte-months.
Sent as a 64-bit integer, exact at every value: read it as an integer,
because a floating-point number loses digits above 9,007,199,254,740,991.</p>

Type: <code>long</code>.

Constraints: range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code>.
