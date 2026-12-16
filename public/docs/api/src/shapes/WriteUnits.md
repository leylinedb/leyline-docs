# WriteUnits

<p>Write units: 4 KiB chunks per distinct node or relationship a write
created, changed or deleted, rounded up per entity per statement.
Sent as a 64-bit integer, exact at every value: read it as an integer,
because a floating-point number loses digits above 9,007,199,254,740,991.</p>

Type: <code>long</code>.

Constraints: range: <code>{&quot;max&quot;:null,&quot;min&quot;:0}</code>.
