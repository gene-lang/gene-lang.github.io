# $fs/remove

```gene
$fs/remove [path : Str] : Nil
```

Deletes the file at `path` and returns `nil`. A path that does not exist is not an error. It does not remove a directory: use `remove_dir`.

**Errors:** OsError

**See also:** [book/io/files](/docs/book/io/files)

**Source:** `src/gene/lib/fs.doc.gene:66`
