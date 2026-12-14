# db/sqlite — A SQLite database client that implements the Db protocol.

A SQLite database client that implements the Db protocol.

Built in as `$db/sqlite/…`.

## Types

- [$db/sqlite/DbError](/docs/lib/gene/db/sqlite/~db~error)
- [$db/sqlite/SqliteDb](/docs/lib/gene/db/sqlite/~sqlite~db)

## Protocols

- [$db/sqlite/Db](/docs/lib/gene/db/sqlite/~db) — The database protocol: exec runs SQL text, execute runs one statement with parameters, query…

## Functions

- [$db/sqlite/open](/docs/lib/gene/db/sqlite/open) — Opens an SQLite database (":memory:" for one in memory) and returns a connection that implements…
- [$db/sqlite/open_file](/docs/lib/gene/db/sqlite/open_file)
- [$db/sqlite/visit_text_rows](/docs/lib/gene/db/sqlite/visit_text_rows)
