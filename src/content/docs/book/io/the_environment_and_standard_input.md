# The environment and standard input

`($os/get_env "HOME" "")` reads an environment variable with a fallback, and
`($os/env? "NAME")` gives `nil` for an unset one. `$os/read_line` reads one
line of standard input, or `nil` at the end:

```gene
(fn main [args]
  (var line ($os/read_line))
  (while ($present? line)
    ($println ($str/upper line))
    (set line ($os/read_line))))
```

```sh
printf 'ada\ngrace\n' | gene run upper.gene
# ADA
# GRACE
```

`$println` writes to standard output and `$eprintln` to standard error
([Printing](/docs/book/values/printing)).
