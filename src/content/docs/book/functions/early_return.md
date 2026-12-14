# Early return

`return` leaves the function at once with a value:

```gene runnable
(fn first_negative [xs]
  (for x in xs
    (if (< x 0) (return x)))
  nil)
(first_negative [3 -1 -2])
# -1
```

A function whose result type is `Nil` returns `nil` whatever its last form
gives. It ends early with `(return)`, and `(return 5)` in it fails to
compile with `return in a Nil function takes no value`.
