# Files

`$fs` reads and writes files. Relative paths resolve against the current
directory:

```gene
(import $fs/[read_text write_text])
(write_text "greeting.txt" "Hello")
(read_text "greeting.txt")
# "Hello"
```

| Function | What it does |
| --- | --- |
| `read_text`, `write_text` | read or replace a file as UTF-8 text |
| `read_bytes`, `write_bytes` | the same for `Bytes` |
| `write_text_atomic`, `write_bytes_atomic` | write a temporary file and rename it into place, so readers never see a partial file |
| `exists?`, `info` | test for a path, or read its `kind`, `size`, and `mode` |
| `list_dir`, `make_dir`, `remove`, `remove_dir`, `rename` | manage directories and files |

The write functions create the directories above the file when they are missing,
so `(write_text "out/reports/today.txt" "...")` needs no `make_dir` first. Pass
`^parents false` to turn that off: the write then fails with an `OsError` when
the parent directory does not exist. `make_dir` also creates every missing
level.

A failure such as a missing file raises an `OsError`, which is an `Error`:
`($fs/read_text "nope.txt")` fails with
`OsError: fs/read_text: cannot open: nope.txt`.

`write_text_atomic` with `^^owner_only` makes the file readable only by its
owner before any content is written, which suits a secret such as a token.
