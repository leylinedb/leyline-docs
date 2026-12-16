# MeterId

<p>Identifies one thing that is measured and billed.</p>
<p>The current meters:</p>
<ul>
<li><code>storage.data</code>, <code>storage.index</code>: graph data and index bytes held, per
GB-month (decimal GB, prorated by the day).</li>
<li><code>storage.history</code>: bytes a graph's retained history keeps beyond its
current data (what superseded commits released and retention still
holds), per GB-month.</li>
<li><code>query.readRequests</code>: queries answered and algorithm jobs completed, per
million.</li>
<li><code>query.writeRequests</code>: writes accepted, synchronous or queued, per
million.</li>
<li><code>query.readUnits</code>: 4 KiB of graph data examined, per million.</li>
<li><code>query.writeUnits</code>: 4 KiB write units per distinct node or relationship
a write creates, changes or deletes, rounded up per entity per statement,
per million.</li>
<li><code>algorithm.computeUnits</code>: blended compute and storage-I/O work of a graph
algorithm job (<code>CALL</code>), anchored to fixed reference weights, per million.</li>
<li><code>import.bytes</code>: source bytes a completed import read, per GB.</li>
<li><code>export.bytes</code>: stored bytes of the graph snapshot a completed export
read (data and index, as the storage meters measure them), per GB. It
does not depend on the format or on the bytes written.</li>
<li><code>storage.backup</code>, <code>storage.backupReplica</code>: backup bytes retained, per
GB-month.</li>
<li><code>backup.restoreBytes</code>, <code>backup.replicationBytes</code>: bytes restored from a
backup and bytes copied to another region, per GB.</li>
<li><code>transfer.egressBytes</code>: response bytes sent for graph requests, as sent
(after compression), per GB.</li>
</ul>
<p>The identifier is the stable part of the contract; new meters may be added
over time without disturbing these.</p>

Type: <code>string</code>.

Constraints: length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[a-z][a-z0-9]*(\\.[a-z][a-zA-Z0-9]*)*$&quot;</code>.
