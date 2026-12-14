# $fs/write_text_atomic

```gene
$fs/write_text_atomic [path : Str text : Str ^owner_only = false ^parents = true] : Nil
```

Writes a Str to a temporary file beside `path`, then renames it into place, so a reader sees the old file or the complete new one. `^^owner_only` restricts the file to its owner before any content is written. Creates any missing directories above the file; pass `^parents false` to fail instead.

**Errors:** OsError

**See also:** [book/io/files](/docs/book/io/files)

**Source:** `src/gene/lib/fs.doc.gene:108`
