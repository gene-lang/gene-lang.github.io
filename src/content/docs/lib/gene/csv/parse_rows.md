# $csv/parse_rows

```gene
$csv/parse_rows [text : Str ^headers : Bool = false ^delimiter = nil ^max_bytes = nil ^max_field_bytes = nil ^max_record_bytes = nil ^max_columns = nil] : List
```

Parses CSV text into a List of rows, each a List of Str, or with `^^headers` a property map keyed by the header row.

**Errors:** CsvError

**See also:** [book/io/csv](/docs/book/io/csv)

**Introduced in:** [`book/io/csv`](/docs/book/io/csv)

**Source:** `src/gene/lib/csv.doc.gene:10`
