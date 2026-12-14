# $db/sqlite/open

```gene
$db/sqlite/open [path : Str]
```

Opens an SQLite database (`":memory:"` for one in memory) and returns a connection that implements `Db`; it keeps an image of the database and rewrites the whole file on each commit.

**See also:** [book/io/sqlite](/docs/book/io/sqlite)

**Introduced in:** [`book/io/sqlite`](/docs/book/io/sqlite)

**Source:** `src/gene/lib/db/sqlite.doc.gene:3`
