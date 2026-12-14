# $fs/list_dir

```gene
$fs/list_dir [path : Str] : List
```

Returns the names of the entries directly inside the directory `path`, as a sorted List of Str without the directory prefix. A path that is not a directory is an `OsError`.

**Errors:** OsError

**See also:** [book/io/files](/docs/book/io/files)

**Source:** `src/gene/lib/fs.doc.gene:38`
