# $fs/exists?

```gene
$fs/exists? [path : Str] : Bool
```

Reports whether a file, directory or link exists at `path`. A path that is missing is `false`, not an error.

**Errors:** OsError

**See also:** [book/io/files](/docs/book/io/files)

**Source:** `src/gene/lib/fs.doc.gene:24`
