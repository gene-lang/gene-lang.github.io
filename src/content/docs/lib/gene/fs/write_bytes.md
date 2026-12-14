# $fs/write_bytes

```gene
$fs/write_bytes [path : Str data : Bytes ^parents = true] : Nil
```

Replaces a file's contents with Bytes and returns `nil`. Creates any missing directories above the file; pass `^parents false` to fail instead.

**Errors:** OsError

**See also:** [book/io/files](/docs/book/io/files)

**Source:** `src/gene/lib/fs.doc.gene:94`
