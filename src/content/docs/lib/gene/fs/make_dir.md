# $fs/make_dir

```gene
$fs/make_dir [path : Str] : Nil
```

Creates the directory `path` and every missing directory above it, and returns `nil`. A directory that already exists is not an error.

**Errors:** OsError

**See also:** [book/io/files](/docs/book/io/files)

**Source:** `src/gene/lib/fs.doc.gene:45`
