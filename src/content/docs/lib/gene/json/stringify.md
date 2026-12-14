# $json/stringify

```gene
$json/stringify [value ^omit_nil = nil ^indent = nil] : Str
```

Writes a Gene value as JSON text. `^^omit_nil` leaves out nil-valued keys, and `^indent n` re-indents with n spaces per level (0 or absent is compact).

**Errors:** JsonError

**See also:** [book/io/json](/docs/book/io/json)

**Introduced in:** [`book/io/json`](/docs/book/io/json)

**Source:** `src/gene/lib/json.doc.gene:10`
