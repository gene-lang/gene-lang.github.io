# $fs/read_bytes

```gene
$fs/read_bytes [path : Str] : Bytes
```

Reads a file and returns its contents as Bytes. A file that cannot be opened is an `OsError`.

**Errors:** OsError

**See also:** [book/io/files](/docs/book/io/files)

**Source:** `src/gene/lib/fs.doc.gene:52`
