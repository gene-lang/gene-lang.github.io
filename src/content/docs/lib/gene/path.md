# path — Path strings: joining, normalization, parents, extensions, and relative paths.

Path strings: joining, normalization, parents, extensions, and relative paths.

Built in as `$path/…`.

## Types

- [$path/PathError](/docs/lib/gene/path/~path~error) (157 B)

## Functions

- [$path/extension](/docs/lib/gene/path/extension) — Returns a path's extension with its dot, such as ".txt", or "" when there is none. (320 B)
- [$path/join](/docs/lib/gene/path/join) — Joins path components with /, without touching the filesystem. (320 B)
- [$path/name](/docs/lib/gene/path/name) (36 B)
- [$path/normalize](/docs/lib/gene/path/normalize) (46 B)
- [$path/parent](/docs/lib/gene/path/parent) (40 B)
- [$path/relative](/docs/lib/gene/path/relative) — Returns a path relative to a base directory, such as "b/c" for "/a/b/c" from "/a". (334 B)
