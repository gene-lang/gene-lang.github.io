# $fs/info

```gene
$fs/info [path : Str] : Map
```

Returns a map describing `path`: `^kind` (`"file"` or `"directory"`), `^size` in bytes, `^symlink` (a Bool) and `^mode` as a number such as `420` for 0644. A missing path is an `OsError`.

**Errors:** OsError

**See also:** [book/io/files](/docs/book/io/files)

**Source:** `src/gene/lib/fs.doc.gene:31`
