# $math/clamp

```gene
$math/clamp [n low high]
```

Returns `n` limited to the range `low` to `high`: `low` when `n` is below it, `high` when `n` is above it, otherwise `n`. A bound is returned as given, so `($math/clamp 15 0 10)` is `10` and `($math/clamp 1.5 0 1)` is `1`. It is a fault when `low` is greater than `high`.

**See also:** [book/values/numbers](/docs/book/values/numbers)

**Source:** `src/gene/lib/math.doc.gene:45`
