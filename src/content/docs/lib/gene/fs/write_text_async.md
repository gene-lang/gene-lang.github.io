# $fs/write_text_async

```gene
$fs/write_text_async [path : Str text : Str ^parents = true] : Task
```

Starts replacing a file's contents with a Str and returns a Task to await. Creates any missing directories above the file; pass `^parents false` to fail the task instead.

**Errors:** OsError

**See also:** [book/io/files](/docs/book/io/files)

**Source:** `src/gene/lib/fs.doc.gene:115`
