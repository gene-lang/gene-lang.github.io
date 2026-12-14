# Assertions

`$assert` checks a condition. It returns `nil` when the condition holds, and
otherwise raises an `AssertionFault` with the message, or with
`assertion failed` when there is none:

```gene runnable
(let count 3)
($assert (== (+ 1 1) 2))
($assert (> count 0) "count must be positive")
# nil
```

The condition uses ordinary truthiness, so `0` and `[]` pass. Compare
explicitly when a value must be exactly `true`. Assertions are always
enabled.

`$test` adds two helpers that work anywhere:

```gene runnable
(import $test/[assert_equal assert_raises])
(assert_equal (+ 1 1) 2)
(let error (assert_raises (fn [] ($assert false)) AssertionFault))
error/.message
# "assertion failed"
```

- `assert_equal actual expected` compares with `==`. A failure reports both
  values.
- `assert_raises thunk Type` calls the function once and returns the error it
  raises, for further checks. It fails if nothing is raised, and lets an
  error of another type through unchanged.
