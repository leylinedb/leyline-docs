# Revision

<p>A resource's revision, for conditional changes. It is opaque: never
construct or parse one, and compare it for equality only. Send back the
value a read returned as <code>expectedRevision</code>; <code>0</code> means the resource has
never been written. A well-formed value that is not the current revision
is refused with a conflict whose reason is <code>versionMismatch</code>; refetch and
reconcile before retrying. A change that loses a race with another write
is refused with <code>concurrentModification</code> instead and can be repeated
unchanged.</p>

Type: <code>string</code>.

Constraints: length: <code>{&quot;max&quot;:64,&quot;min&quot;:1}</code>; pattern: <code>&quot;^[0-9A-Za-z]+$&quot;</code>.
