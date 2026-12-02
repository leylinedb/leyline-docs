# SearchText

<p>Words to find, in any order, each matched ignoring case and accents
against the start of a word of a name or address: <code>ada</code> finds
"Ada Lovelace", <code>love</code> and <code>lovelase</code> (one typo, from four characters)
find it too. At most eight words; every one must match. No control
characters.</p>

Type: <code>string</code>.

Constraints: length: <code>{&quot;max&quot;:128,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[^\\x00-\\x1F\\x7F-\\x9F]+$&quot;</code>.
