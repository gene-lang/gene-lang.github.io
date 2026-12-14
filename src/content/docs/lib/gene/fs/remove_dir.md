# $fs/remove_dir

```gene
$fs/remove_dir [path : Str] : Nil
```

Removes the empty directory `path` and returns `nil`. A path that does not exist is not an error; a directory that still has entries, or a file, is an `OsError`.

**Errors:** OsError

**See also:** [book/io/files](/docs/book/io/files)

**Source:** `src/gene/lib/fs.doc.gene:73`
