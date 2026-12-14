# Running programs

`$os/exec` runs a program with literal string arguments and returns a map
with `status`, `stdout`, `stderr`, and `timed_out`:

```gene
(let result ($os/exec "git" "log" "--oneline" "-5" ^dir "/work/project"))
(if (== result/status 0) result/stdout else result/stderr)
```

- Arguments are passed as they are, with no shell, so spaces and `*` need no
  quoting. Spread a List with `args...`.
- `^^full` with a single string runs it through the shell, for pipelines
  and redirection: `($os/exec ^^full "printf abc | tr a-z A-Z")`.
- `^dir` sets the program's directory, and `^env` adds or replaces variables
  (`nil` removes one). `^timeout_ms` bounds the run; a timed-out run has
  `status -1` and `timed_out true`.
- A nonzero exit status is data in the result, not an error. A program that
  cannot be started raises an `OsError`, such as
  `os/exec could not start 'nope': No such file or directory`.

`$os/exec_async` takes the same arguments and returns a Task, so other work
continues while the program runs ([Tasks, channels, and
actors](/docs/book/concurrency)):

```gene
(let result (await ($os/exec_async "make" "test")))
```
