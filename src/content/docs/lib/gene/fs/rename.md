# $fs/rename

```gene
$fs/rename [from : Str to : Str] : Nil
```

Moves the file or directory `from` to `to` and returns `nil`, replacing a file already at `to`. A `from` that does not exist is an `OsError`.

**Errors:** OsError

**See also:** [book/io/files](/docs/book/io/files)

**Source:** `src/gene/lib/fs.doc.gene:80`
