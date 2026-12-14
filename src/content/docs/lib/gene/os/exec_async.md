# $os/exec_async

```gene
$os/exec_async [command : Str ^dir = nil ^env = nil ^full : Bool = false ^timeout_ms = nil ^max_bytes = nil arguments...]
```

Runs a program as `$os/exec` does and returns a Task for the same result map.

**Errors:** OsError

**See also:** [book/io/running_programs](/docs/book/io/running_programs)

**Introduced in:** [`book/io/running_programs`](/docs/book/io/running_programs)

**Source:** `src/gene/lib/os.doc.gene:10`
