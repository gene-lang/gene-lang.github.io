# csv — CSV rows and documents: encoding, parsing, and streaming readers.

CSV rows and documents: encoding, parsing, and streaming readers.

Built in as `$csv/…`.

## Types

- [$csv/CsvError](/docs/lib/gene/csv/~csv~error) (150 B)
- [$csv/CsvReader](/docs/lib/gene/csv/~csv~reader) (139 B)

## Protocols

- [$csv/AsyncReader](/docs/lib/gene/csv/~async~reader) (154 B)
- [$csv/IoResource](/docs/lib/gene/csv/~io~resource) (343 B)

## Functions

- [$csv/_feed](/docs/lib/gene/csv/~5ffeed) (36 B)
- [$csv/_finish_next](/docs/lib/gene/csv/~5ffinish_next) (50 B)
- [$csv/_source_closed](/docs/lib/gene/csv/~5fsource_closed) (54 B)
- [$csv/_step](/docs/lib/gene/csv/~5fstep) (36 B)
- [$csv/encode_row](/docs/lib/gene/csv/encode_row) — Encodes a List of fields as one CSV record, quoting fields that need it and ending with CRLF… (385 B)
- [$csv/parse_rows](/docs/lib/gene/csv/parse_rows) — Parses CSV text into a List of rows, each a List of Str, or with ^^headers a property map keyed… (489 B)
- [$csv/reader](/docs/lib/gene/csv/reader) (38 B)
