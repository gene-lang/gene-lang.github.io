# Writing examples

A spec file groups examples with `describe` and declares each one with `it`.
Its name ends in `_spec.gene`, and it usually lives under `tests/`:

```gene
# tests/list_spec.gene
(import $test/[assert_equal assert_raises before_each context describe it])

(describe "a list"
  (before_each [t]
    (set t/items []))

  (it "starts empty" [t]
    ($assert t/items/.empty?))

  (context "after adding an item"
    (before_each [t]
      (t/items .push 7))

    (it "contains that item" [t]
      (assert_equal t/items [7]))

    (it "is skipped for now" [t] ^skip "waiting on sort"
      (assert_equal t/items [0]))))
```

- `context` groups exactly as `describe` does. It reads better for a
  scenario.
- An example's parameter list is `[]`, or `[t]` to receive the fixture.
  Hooks take the same list.
- `^skip "reason"` skips an example, with a reason that is required.
- An example passes when it finishes without raising. Its value is ignored,
  so returning `false` is not a failure; assert instead.
