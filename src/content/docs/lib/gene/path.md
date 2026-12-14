# path — Path strings: joining, normalization, parents, extensions, and relative paths.

Path strings: joining, normalization, parents, extensions, and relative paths.

Built in as `$path/…`.

## Types

- [$path/PathError](/docs/lib/gene/path/~path~error)

## Functions

- [$path/extension](/docs/lib/gene/path/extension) — Returns a path's extension with its dot, such as ".txt", or "" when there is none.
- [$path/join](/docs/lib/gene/path/join) — Joins path components with /, without touching the filesystem.
- [$path/name](/docs/lib/gene/path/name)
- [$path/normalize](/docs/lib/gene/path/normalize)
- [$path/parent](/docs/lib/gene/path/parent)
- [$path/relative](/docs/lib/gene/path/relative) — Returns a path relative to a base directory, such as "b/c" for "/a/b/c" from "/a".
