# Input and output

This chapter reads and writes files, works with paths, JSON, and CSV, runs
other programs, reads standard input, and stores data in SQLite.

## Sections

- [Files](/docs/book/io/files) — $fs reads and writes files. (1.3 KB)
- [Paths](/docs/book/io/paths) — $path works on path strings without touching the filesystem: (590 B)
- [JSON](/docs/book/io/json) — $json/parse reads JSON into Gene values, and $json/stringify writes it. (854 B)
- [CSV](/docs/book/io/csv) — $csv/parse_rows reads CSV text. (417 B)
- [Running programs](/docs/book/io/running_programs) — $os/exec runs a program with literal string arguments and returns a map with status, stdout… (1.1 KB)
- [The environment and standard input](/docs/book/io/the_environment_and_standard_input) — ($os/get_env "HOME" "") reads an environment variable with a fallback, and ($os/env? "NAME")… (563 B)
- [SQLite](/docs/book/io/sqlite) — $db/sqlite opens a database and speaks the Db protocol. (858 B)
- [Serializing Gene data](/docs/book/io/serializing_gene_data) — $serde/write_data writes a Gene value as text, and $serde/read_data reads it back to an equal value: (660 B)
