# Ordering

`$order/sort` sorts a List, `$order/sort_by` sorts by a key, and
`$order/compare` gives `-1`, `0`, or `1`:

```gene runnable
[($order/sort [3 1 2])
 ($order/sort_by [{^n 2} {^n 1}] /n)
 ($order/compare 1 2)]
# [[1 2 3] [{^n 1} {^n 2}] -1]
```
