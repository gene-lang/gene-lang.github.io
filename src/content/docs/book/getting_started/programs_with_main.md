# Programs with main

When a file defines `main`, `gene run` calls it after the top-level forms
and passes the command-line arguments:

```gene
(fn main [args]
  (let name (?? args/0 "world"))
  ($println $"Hello, ${name}!")
  0)
```

```sh
gene run hello.gene Ada
# Hello, Ada!
```

- `args` is a `(List Str)`, empty when no arguments are given. `args/0`
  reads the first one, and a position past the end reads `nil`, so `??`
  supplies a default.
- `main` returns `nil` for success or an Int to use as the exit code.
