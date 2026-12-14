# $math/max

```gene
$math/max [a b]
```

Returns the larger of two numbers, unchanged: an Int when that argument is an Int. It takes exactly two arguments; a list or three arguments is a fault, so compare pairs for more. Example: `($math/max 3 5)` is `5` and `($math/max 3 5.5)` is `5.5`.

**See also:** [book/values/numbers](/docs/book/values/numbers)

**Source:** `src/gene/lib/math.doc.gene:101`
