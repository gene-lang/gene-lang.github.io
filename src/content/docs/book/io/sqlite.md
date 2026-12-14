# SQLite

`$db/sqlite` opens a database and speaks the `Db` protocol. Pass values as
parameters, never by building SQL strings:

```gene runnable
(import $db/sqlite/[Db open])
(let db (open ":memory:"))
(try
  (db .Db:exec "create table people (name text, age int)")
  (db .Db:execute "insert into people(name, age) values (?, ?)" "Ada" 36)
  (db .Db:query "select name, age from people")
  ensure (db .Db:close))
# [{^name "Ada" ^age 36}]
```

- `query` returns a List of property maps.
- `query_one` returns one row or `nil`.
- `execute` runs one statement with parameters.
- `exec` runs SQL text without parameters.

For a long-lived file, `(open_file "app.sqlite" ^^create)` writes only the
pages each commit changes. `open` instead keeps an image of the database and
rewrites the whole file on every commit. `$db/postgres` speaks the same `Db`
protocol.
