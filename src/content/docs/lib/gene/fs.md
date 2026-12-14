# fs — Filesystem operations: reading, writing, directories, links, metadata, locking, and watching.

Filesystem operations: reading, writing, directories, links, metadata, locking, and watching.

Built in as `$fs/…`.

## Types

- [$fs/FsChange](/docs/lib/gene/fs/~fs~change)
- [$fs/FsError](/docs/lib/gene/fs/~fs~error)
- [$fs/FsFileLock](/docs/lib/gene/fs/~fs~file~lock)
- [$fs/FsLimitError](/docs/lib/gene/fs/~fs~limit~error)
- [$fs/FsWatcher](/docs/lib/gene/fs/~fs~watcher)
- [$fs/WatcherClosed](/docs/lib/gene/fs/~watcher~closed)

## Functions

- [$fs/create_symlink](/docs/lib/gene/fs/create_symlink)
- [$fs/exists?](/docs/lib/gene/fs/exists~3f) — Reports whether a file, directory or link exists at path.
- [$fs/info](/docs/lib/gene/fs/info) — Returns a map describing path: ^kind ("file" or "directory"), ^size in bytes, ^symlink (a Bool)…
- [$fs/list_dir](/docs/lib/gene/fs/list_dir) — Returns the names of the entries directly inside the directory path, as a sorted List of Str…
- [$fs/make_dir](/docs/lib/gene/fs/make_dir) — Creates the directory path and every missing directory above it, and returns nil.
- [$fs/read_bytes](/docs/lib/gene/fs/read_bytes) — Reads a file and returns its contents as Bytes.
- [$fs/read_text](/docs/lib/gene/fs/read_text) — Reads a file and returns its contents as a Str.
- [$fs/read_text_async](/docs/lib/gene/fs/read_text_async)
- [$fs/read_text_page](/docs/lib/gene/fs/read_text_page)
- [$fs/real_path](/docs/lib/gene/fs/real_path) — Returns path as an absolute, normalized path.
- [$fs/remove](/docs/lib/gene/fs/remove) — Deletes the file at path and returns nil.
- [$fs/remove_dir](/docs/lib/gene/fs/remove_dir) — Removes the empty directory path and returns nil.
- [$fs/rename](/docs/lib/gene/fs/rename) — Moves the file or directory from to to and returns nil, replacing a file already at to.
- [$fs/set_mode](/docs/lib/gene/fs/set_mode) — Sets the permission bits of path, given as a number such as 384 for 0600, and returns nil.
- [$fs/try_lock](/docs/lib/gene/fs/try_lock)
- [$fs/walk](/docs/lib/gene/fs/walk) — Returns a lazy Stream of records, with path, relative_path, kind, and size, for each entry under…
- [$fs/watch](/docs/lib/gene/fs/watch)
- [$fs/write_bytes](/docs/lib/gene/fs/write_bytes) — Replaces a file's contents with Bytes and returns nil.
- [$fs/write_bytes_atomic](/docs/lib/gene/fs/write_bytes_atomic) — Writes Bytes to a temporary file beside path, then renames it into place, so a reader sees the…
- [$fs/write_text](/docs/lib/gene/fs/write_text) — Replaces a file's contents with a Str and returns nil.
- [$fs/write_text_async](/docs/lib/gene/fs/write_text_async) — Starts replacing a file's contents with a Str and returns a Task to await.
- [$fs/write_text_atomic](/docs/lib/gene/fs/write_text_atomic) — Writes a Str to a temporary file beside path, then renames it into place, so a reader sees the…
