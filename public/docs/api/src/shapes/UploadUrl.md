# UploadUrl

<p>A URL to upload to. Send the bytes with an HTTP <code>PUT</code>.</p>
<p>Time-limited and specific to one file or part. Do not log it or pass it on
— until it expires, anyone holding it can upload with it.</p>

Type: <code>string</code>.

Constraints: length: <code>{&quot;max&quot;:8192,&quot;min&quot;:1}</code>.
