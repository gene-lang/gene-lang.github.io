# Processing standard input

`gene pipe` reads input one line at a time and writes each result to standard
output. Without an expression it copies the records. A callable is evaluated
once and applied to each input record in order.

```sh
gene pipe --skip-blank '$str/trim' < names.txt
gene pipe --skip-first '$str/trim' < names-with-header.txt
gene pipe '(=> $str/trim -> $take 2 -> $into [])' < names.txt
```

A leading-arrow pipeline receives the input Stream once. `->` passes the
current value to a stage, and `=>` applies a stage to each item. In stream
mode the command consumes a returned Stream. A List returned by `$into` is one result.
Use `--each` or `--stream` to select how the callable receives input explicitly.

Use `--file transform.gene` when the transform needs imports or setup code.
Gene loads the file as a module and uses its final value as the callable.
Relative imports resolve from the file's directory. End the file with a
literal leading-arrow pipeline to select stream mode automatically.

```sh
gene pipe --file transform.gene < names.txt
```

```sh
printf '{^name "Ada"} {^name "Lin"}\n' | gene pipe --gene --out text '/name'
printf 'nil false 0 [nil]\n' | gene pipe --gene --skip-nil-out
```

With `--gene`, a record is one top-level Gene form. A form may span multiple
lines, and several forms may appear on one line. Forms from stdin are parsed
as data. Gene code can also read forms from a Stream of chunks with
`$parse/read_stream`. Output in Gene format uses reader syntax, including
quotes around strings. Use `--out text` for raw strings or `--out gene` to encode text-mode
results as Gene forms.

Use `--skip-first` to drop the first line, or `--skip N` to drop the first
`N` lines. Blank lines count toward this limit even when `--skip-blank` is
set. In Gene mode, these options count complete top-level forms. Skipping
happens before the transform receives input.

In line mode, `--skip-blank` skips whitespace-only input, including empty
lines. `--skip-nil-out` suppresses top-level nil results. Use `--no-emit` to
process input for effects and handle stdout yourself. Gene-form input allows
up to 16 MiB per record and a nesting depth of 512.

The command exits with status 2 for an invalid argument or transform and
status 1 for an input, processing, or output error. Earlier records stay
written when a later record fails. Diagnostics go to stderr.
