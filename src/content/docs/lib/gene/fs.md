# fs — Filesystem operations: reading, writing, directories, links, metadata, locking, and watching.

Filesystem operations: reading, writing, directories, links, metadata, locking, and watching.

Built in as `$fs/…`.

## Types

- [$fs/FsChange](/docs/lib/gene/fs/~fs~change) (40 B)
- [$fs/FsError](/docs/lib/gene/fs/~fs~error) (143 B)
- [$fs/FsFileLock](/docs/lib/gene/fs/~fs~file~lock) (144 B)
- [$fs/FsLimitError](/docs/lib/gene/fs/~fs~limit~error) (163 B)
- [$fs/FsWatcher](/docs/lib/gene/fs/~fs~watcher) (219 B)
- [$fs/WatcherClosed](/docs/lib/gene/fs/~watcher~closed) (167 B)

## Functions

- [$fs/create_symlink](/docs/lib/gene/fs/create_symlink) (52 B)
- [$fs/exists?](/docs/lib/gene/fs/exists~3f) — Reports whether a file, directory or link exists at path. (290 B)
- [$fs/info](/docs/lib/gene/fs/info) — Returns a map describing path: ^kind ("file" or "directory"), ^size in bytes, ^symlink (a Bool)… (362 B)
- [$fs/list_dir](/docs/lib/gene/fs/list_dir) — Returns the names of the entries directly inside the directory path, as a sorted List of Str… (356 B)
- [$fs/make_dir](/docs/lib/gene/fs/make_dir) — Creates the directory path and every missing directory above it, and returns nil. (317 B)
- [$fs/read_bytes](/docs/lib/gene/fs/read_bytes) — Reads a file and returns its contents as Bytes. (282 B)
- [$fs/read_text](/docs/lib/gene/fs/read_text) — Reads a file and returns its contents as a Str. (296 B)
- [$fs/read_text_async](/docs/lib/gene/fs/read_text_async) (54 B)
- [$fs/read_text_page](/docs/lib/gene/fs/read_text_page) (52 B)
- [$fs/real_path](/docs/lib/gene/fs/real_path) — Returns path as an absolute, normalized path. (271 B)
- [$fs/remove](/docs/lib/gene/fs/remove) — Deletes the file at path and returns nil. (318 B)
- [$fs/remove_dir](/docs/lib/gene/fs/remove_dir) — Removes the empty directory path and returns nil. (348 B)
- [$fs/rename](/docs/lib/gene/fs/rename) — Moves the file or directory from to to and returns nil, replacing a file already at to. (329 B)
- [$fs/set_mode](/docs/lib/gene/fs/set_mode) — Sets the permission bits of path, given as a number such as 384 for 0600, and returns nil. (290 B)
- [$fs/try_lock](/docs/lib/gene/fs/try_lock) (40 B)
- [$fs/walk](/docs/lib/gene/fs/walk) — Returns a lazy Stream of records, with path, relative_path, kind, and size, for each entry under… (469 B)
- [$fs/watch](/docs/lib/gene/fs/watch) (34 B)
- [$fs/write_bytes](/docs/lib/gene/fs/write_bytes) — Replaces a file's contents with Bytes and returns nil. (361 B)
- [$fs/write_bytes_atomic](/docs/lib/gene/fs/write_bytes_atomic) — Writes Bytes to a temporary file beside path, then renames it into place, so a reader sees the… (450 B)
- [$fs/write_text](/docs/lib/gene/fs/write_text) — Replaces a file's contents with a Str and returns nil. (422 B)
- [$fs/write_text_async](/docs/lib/gene/fs/write_text_async) — Starts replacing a file's contents with a Str and returns a Task to await. (398 B)
- [$fs/write_text_atomic](/docs/lib/gene/fs/write_text_atomic) — Writes a Str to a temporary file beside path, then renames it into place, so a reader sees the… (544 B)
