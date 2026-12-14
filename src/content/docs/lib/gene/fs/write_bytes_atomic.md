# $fs/write_bytes_atomic

```gene
$fs/write_bytes_atomic [path : Str data : Bytes ^parents = true] : Nil
```

Writes Bytes to a temporary file beside `path`, then renames it into place, so a reader sees the old file or the complete new one. Creates any missing directories above the file; pass `^parents false` to fail instead.

**Errors:** OsError

**See also:** [book/io/files](/docs/book/io/files)

**Source:** `src/gene/lib/fs.doc.gene:101`
