# $db/sqlite/Db

```gene
$db/sqlite/Db
```

The database protocol: `exec` runs SQL text, `execute` runs one statement with parameters, `query` returns rows as property maps, `query_one` returns one row or `nil`, and `transaction`, `close`, and `closed?` manage the connection.

**See also:** [book/io/sqlite](/docs/book/io/sqlite)

**Introduced in:** [`book/io/sqlite`](/docs/book/io/sqlite)

## Messages

- [$db/sqlite/Db:close](/docs/lib/gene/db/sqlite/~db~3aclose) — Alias of `$db/Db:close`. (102 B)
- [$db/sqlite/Db:closed?](/docs/lib/gene/db/sqlite/~db~3aclosed~3f) — Alias of `$db/Db:closed?`. (110 B)
- [$db/sqlite/Db:exec](/docs/lib/gene/db/sqlite/~db~3aexec) — Alias of `$db/Db:exec`. (98 B)
- [$db/sqlite/Db:execute](/docs/lib/gene/db/sqlite/~db~3aexecute) — Alias of `$db/Db:execute`. (110 B)
- [$db/sqlite/Db:query](/docs/lib/gene/db/sqlite/~db~3aquery) — Alias of `$db/Db:query`. (102 B)
- [$db/sqlite/Db:query_one](/docs/lib/gene/db/sqlite/~db~3aquery_one) — Alias of `$db/Db:query_one`. (118 B)
- [$db/sqlite/Db:transaction](/docs/lib/gene/db/sqlite/~db~3atransaction) — Alias of `$db/Db:transaction`. (126 B)
