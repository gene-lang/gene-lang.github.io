# $math/mod

```gene
$math/mod [a b]
```

Returns the floor modulo of `a` by `b`: the remainder after rounding the quotient down, so the result has the sign of `b`. Example: `($math/mod -30 360)` is `330` and `($math/mod 7 3)` is `1`. Two Ints give an Int, and a Float argument gives a Float. A zero `b` is a fault, as with `//`, which is the truncating remainder (`(// -30 360)` is `-30`).

**See also:** [book/values/numbers](/docs/book/values/numbers)

**Source:** `src/gene/lib/math.doc.gene:115`
