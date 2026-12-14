# csv — CSV rows and documents: encoding, parsing, and streaming readers.

CSV rows and documents: encoding, parsing, and streaming readers.

Built in as `$csv/…`.

## Types

- [$csv/CsvError](/docs/lib/gene/csv/~csv~error)
- [$csv/CsvReader](/docs/lib/gene/csv/~csv~reader)

## Protocols

- [$csv/AsyncReader](/docs/lib/gene/csv/~async~reader)
- [$csv/IoResource](/docs/lib/gene/csv/~io~resource)

## Functions

- [$csv/_feed](/docs/lib/gene/csv/~5ffeed)
- [$csv/_finish_next](/docs/lib/gene/csv/~5ffinish_next)
- [$csv/_source_closed](/docs/lib/gene/csv/~5fsource_closed)
- [$csv/_step](/docs/lib/gene/csv/~5fstep)
- [$csv/encode_row](/docs/lib/gene/csv/encode_row) — Encodes a List of fields as one CSV record, quoting fields that need it and ending with CRLF…
- [$csv/parse_rows](/docs/lib/gene/csv/parse_rows) — Parses CSV text into a List of rows, each a List of Str, or with ^^headers a property map keyed…
- [$csv/reader](/docs/lib/gene/csv/reader)
