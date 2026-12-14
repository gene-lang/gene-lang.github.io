# Lists

A List holds values by position. `.get` reads a position, and a negative
position counts from the end. A position past the end reads `nil`:

```gene runnable
(let xs [10 20 30])
[(xs .get 0) (xs .get -1) (xs .get 9) xs/.first xs/.last (xs .contains? 20)]
# [10 30 nil 10 30 true]
```

A List made with `[…]` is mutable. `push` appends, and `set` replaces a
position:

```gene runnable
(let xs [1 2])
(xs .push 3)
(xs .set 0 9)
xs
# [9 2 3]
```

Use `$list/fill` to allocate a List of a given length with every slot already
set. The value defaults to `nil`.

```gene runnable
(let counts ($list/fill 4 0))
(counts .set 2 7)
[counts ($list/fill 3) ($list/fill 0)]
# [[0 0 7 0] [nil nil nil] []]
```

Each slot starts with the same value. If you pass a mutable List or Map,
mutating it through one slot is visible through the others. Replacing a slot
with `.set` only changes that slot. For dense numeric data, `($buffer U8 n)`
allocates `n` packed zero bytes.

`(strings .join separator)` joins a List of strings, and `$reverse`,
`$take`, and `$drop` make new Lists from part of one.
