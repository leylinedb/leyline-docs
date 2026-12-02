# MicroUsd

<p>An amount of money in millionths of a US dollar, so that no amount
depends on floating-point rounding. Never negative.
Sent as a 64-bit integer, exact at every value: read it as an integer,
because a floating-point number loses digits above 9,007,199,254,740,991.</p>

Type: <code>long</code>.

Constraints: range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code>.
