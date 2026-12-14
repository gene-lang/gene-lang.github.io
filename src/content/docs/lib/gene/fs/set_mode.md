# $fs/set_mode

```gene
$fs/set_mode [path : Str mode : Int] : Nil
```

Sets the permission bits of `path`, given as a number such as `384` for 0600, and returns `nil`.

**Errors:** OsError

**See also:** [book/io/files](/docs/book/io/files)

**Source:** `src/gene/lib/fs.doc.gene:87`
