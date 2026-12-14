# $os/exec

```gene
$os/exec [command : Str ^dir = nil ^env = nil ^full : Bool = false ^timeout_ms = nil ^max_bytes = nil arguments...] : Map
```

Runs a program with literal string arguments and no shell, and returns a map with `status`, `stdout`, `stderr`, and `timed_out`; a nonzero status is data, not an error.

**Errors:** OsError

**See also:** [book/io/running_programs](/docs/book/io/running_programs)

**Introduced in:** [`book/io/running_programs`](/docs/book/io/running_programs)

**Source:** `src/gene/lib/os.doc.gene:3`
