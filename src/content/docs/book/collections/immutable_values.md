# Immutable values

`#[…]` and `#{…}` are immutable literals. `$freeze` makes a value and
everything inside it immutable, and `$thaw` makes a mutable copy:

```gene runnable
(let frozen ($freeze [1 [2]]))
(let copy ($thaw frozen))
(copy .push 3)
[(try (frozen/1 .push 3) catch Throwable "immutable") copy]
# ["immutable" [1 [2] 3]]
```

`$assoc_in` and `$update_in` change a nested value along a Path and return a
new root, leaving the original as it was:

```gene runnable
(let v {^a {^b 1}})
[($assoc_in v /a/b 2) ($update_in v /a/b (fn [x] (+ x 10))) v]
# [{^a {^b 2}} {^a {^b 11}} {^a {^b 1}}]
```
