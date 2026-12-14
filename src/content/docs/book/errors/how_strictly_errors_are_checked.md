# How strictly errors are checked

By default, error rows are checked at run time, and nothing is required
ahead of time. A module can ask for more with `^errors_mode`:

| Mode | What the compiler does |
| --- | --- |
| `dynamic` (default) | nothing new; rows are still checked at run time |
| `warn` | reports unhandled errors and violated rows, and runs anyway |
| `strict` | rejects them before the program runs |

```gene
(mod app ^errors_mode strict)
```

`gene run --errors-mode strict file.gene` applies a mode to one run. Under
`strict`, a function that calls `parse_age` without handling its
`ParseError` is rejected before it runs:

```text
error checking: 'main' declares [] but may raise [ParseError]. Catch the
escaping errors or add them to ^errors. Origin: main -> parse_age -> fail ParseError
```

In a strict module, exported functions must declare an `^errors` row, and
private helpers have theirs inferred. A loose module can call a strict one,
and the reverse, without either taking on the other's mode.
