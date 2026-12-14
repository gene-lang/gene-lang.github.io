# $csv/encode_row

```gene
$csv/encode_row [fields : (List Str) ^delimiter = nil]
```

Encodes a List of fields as one CSV record, quoting fields that need it and ending with CRLF, and returns it as Bytes.

**Errors:** CsvError

**See also:** [book/io/csv](/docs/book/io/csv)

**Introduced in:** [`book/io/csv`](/docs/book/io/csv)

**Source:** `src/gene/lib/csv.doc.gene:3`
