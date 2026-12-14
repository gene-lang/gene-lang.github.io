# $json/parse

```gene
$json/parse [text : Str ^strict = nil ^max_depth = nil]
```

Parses JSON text into Gene values: an object becomes a property map, and `null` becomes `nil`.

**Errors:** JsonError

**See also:** [book/io/json](/docs/book/io/json)

**Introduced in:** [`book/io/json`](/docs/book/io/json)

**Source:** `src/gene/lib/json.doc.gene:3`
