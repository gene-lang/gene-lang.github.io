# Sets

`(Set …)` makes a Set, which ignores repeated values:

```gene runnable
(let s (Set 1 2 2))
[($set_size s) ($set_has? s 2) (s .contains? 3)]
# [2 true false]
```
