# store/fs — A filesystem-backed key-value store.

A filesystem-backed key-value store.

Built in as `$store/fs/…`.

## Types

- [$store/fs/FsStore](/docs/lib/gene/store/fs/~fs~store)
- [$store/fs/StoreError](/docs/lib/gene/store/fs/~store~error)

## Protocols

- [$store/fs/Store](/docs/lib/gene/store/fs/~store) — The key-value store protocol: put, get, has?, delete, keys, and clear work on named records…

## Functions

- [$store/fs/open](/docs/lib/gene/store/fs/open) — Opens a store that keeps its records in the ^root directory and returns it; it implements Store.
