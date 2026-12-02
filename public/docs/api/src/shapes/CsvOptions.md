# CsvOptions

<p>CSV field and quote characters.</p>
<p>If <code>delimiter</code> is omitted, Leyline detects it from each file's header
by choosing the separator producing the most columns among comma,
vertical bar, tab, and semicolon. The quote character defaults to
a double quote.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>delimiter</code> | <code>delimiter</code> | [CsvCharacter](../shapes/CsvCharacter.md) | No | — | length: <code>{&quot;max&quot;:1,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[\\t\\x20-\\x7E]$&quot;</code> | <p>The field separator, one character.</p>  |
| <code>quote</code> | <code>quote</code> | [CsvCharacter](../shapes/CsvCharacter.md) | No | — | length: <code>{&quot;max&quot;:1,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[\\t\\x20-\\x7E]$&quot;</code> | <p>The quoting character, one character.</p>  |
