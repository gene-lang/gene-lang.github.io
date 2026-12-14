# Computed paths

A path expression is data as well as a read. `data/a` is read as
`(path data a)`, and the quoted form shows it:

```gene runnable
(quote data/a)
# (path data a)
```

Segments are literal: `(path data a)` reads the key `a`. Prefix a segment
with `%` to evaluate it instead, which is how a segment can come from a
variable:

```gene runnable
(let data {^a 1})
(let k "a")
[(path data a) (path data %k)]
# [1 1]
```

Both forms are ordinary code; a macro uses the same shape when it has to
insert a computed segment into code it generates.
