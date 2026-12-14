# $fs/walk

```gene
$fs/walk [root : Str ^follow_symlinks = nil ^max_depth = nil ^max_entries_per_dir = nil ^max_entries_total = nil]
```

Returns a lazy Stream of records, with `path`, `relative_path`, `kind`, and `size`, for each entry under a directory; close it when done early.

**Errors:** FsError

**See also:** [book/io/paths](/docs/book/io/paths)

**Introduced in:** [`book/io/paths`](/docs/book/io/paths)

**Source:** `src/gene/lib/fs.doc.gene:10`
