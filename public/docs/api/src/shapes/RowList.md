# RowList

<p>Query rows in column order. Each row is a list of result values lined up
with <code>columns</code>; a column with no value is <code>null</code>.</p>
<p>A node is <code>{"node": {"key", "labels", "props"}}</code>: labels are sorted and
unique, with an empty list for an unlabeled node, and a node's key is
independent of its labels. A relationship is
<code>{"relationship": {"src", "label", "dst", "props"}}</code> and has one label.
Property values are result values too.</p>
<p>Interactive query responses have a 5 MiB serialized limit.</p>

Type: <code>list</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>member</code> | <code>member</code> | [ResultRow](../shapes/ResultRow.md) | No | — | length: <code>{&quot;max&quot;:1048576,&quot;min&quot;:null}</code> |  |

Constraints: length: <code>{&quot;max&quot;:2000000,&quot;min&quot;:null}</code>.
