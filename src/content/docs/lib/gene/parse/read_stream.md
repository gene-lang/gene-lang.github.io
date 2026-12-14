# $parse/read_stream

```gene
$parse/read_stream [chunks : Stream] : Stream
```

Reads top-level Gene forms lazily from a Stream of Bytes or Str chunks. Forms can cross chunk boundaries. The returned Stream owns its source and closes it on exhaustion, failure, or explicit close. A malformed input raises ParseError when pulled. The reader allows 16 MiB per record and a nesting depth of 512.

**See also:** [book/tools/processing_standard_input](/docs/book/tools/processing_standard_input)

**Source:** `src/gene/lib/parse.doc.gene:3`
