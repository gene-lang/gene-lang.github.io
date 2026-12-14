# $fs/write_text

```gene
$fs/write_text [path : Str text : Str ^parents = true] : Nil
```

Replaces a file's contents with a Str and returns `nil`. Creates any missing directories above the file; pass `^parents false` to fail instead.

**Errors:** OsError

**See also:** [book/io/files](/docs/book/io/files)

**Introduced in:** [`book/io/files`](/docs/book/io/files)

**Source:** `src/gene/lib/fs.doc.gene:17`
