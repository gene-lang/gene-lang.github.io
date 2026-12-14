# Loops

`for` runs its body once for each item of a List or a Stream. `while` runs
while its condition holds, and `loop` runs until a `break`. `continue`
skips to the next pass:

```gene runnable
(var total 0)
(for n in [1 2 3 4]
  (if (== n 2) (continue))
  (set total (+ total n)))
(while (< total 10) (set total (+ total 1)))
(var steps 0)
(loop
  (set steps (+ steps 1))
  (if (== steps 3) (break)))
[total steps]
# [10 3]
```

`(repeat n …)` runs its body `n` times, and `(repeat i in n …)` also binds an
index from `0` to `n - 1`:

```gene runnable
(var squares [])
(repeat i in 4 (squares .push (* i i)))
squares
# [0 1 4 9]
```

A loop's variable belongs to the loop. It shadows an outer binding of the
same name only inside the loop, and a later loop may use the name again.
A loop is a statement, so its value is `nil`. To build a result, collect it
in a binding as above, or transform the collection instead
([Collections and streams](/docs/book/collections)).

> **Watch out:** `break` carries no value. `(break 5)` fails with
> `break expects no arguments`; assign the value to a binding before the
> `break`.

> **Watch out:** `for` reads list-like values. `(for x in {^a 1} …)` fails
> with `for cannot iterate a Map; use (map_for [key value] in …)`
> ([Collections and streams](/docs/book/collections)).
