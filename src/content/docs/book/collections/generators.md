# Generators

A function marked `^^generator` returns a Stream. Its body runs only as items
are pulled, and `yield` produces each one:

```gene runnable
(fn ^^generator naturals []
  (var n 0)
  (while true
    (yield n)
    (set n (+ n 1))))
((naturals) => * 2 -> $take 4 -> $into [])
# [0 2 4 6]
```

The Stream is infinite here, and `$take 4` is what stops it. `yield`
requires the `^^generator` marker on its own function.
