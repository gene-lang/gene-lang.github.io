# Running tests

`gene test` finds every `tests/**/*_spec.gene`, loads the files, and runs
their examples in declaration order:

```sh
gene test                          # every spec under tests/
gene test tests/list_spec.gene     # one file
gene test --name "adding an item"  # examples whose full name contains the text
```

```text
[passed] a list starts empty
[passed] a list after adding an item contains that item
[skipped] a list after adding an item is skipped for now (waiting on sort)
2 passed, 0 failed, 0 errors, 1 skipped
```

A failing `assert_equal` reports where it failed and both values:

```text
[failed] math adds
    example: values are not equal
      at tests/fail_spec.gene:4:5
      expected: 3
        actual: 2
```

- An example whose assertion failed counts as `failed`. One that raised
  anything else, such as an error from a hook, counts under `errors`.
- The exit code is `0` when everything passed, `1` when any example failed
  or a file failed to load, and `2` for bad usage or when nothing was
  selected.
- `gene test` does not call a file's `main`. `($test/run)` runs the
  registered examples from code and returns a `TestResult` with `passed`,
  `failed`, `errors`, `skipped`, and `exit_code`.
