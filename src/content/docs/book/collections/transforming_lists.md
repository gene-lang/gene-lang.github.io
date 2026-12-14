# Transforming lists

`$map` keeps one result per item, and `$filter` keeps the items its function
accepts. `$filter_map` maps and then drops `nil` results, while keeping
`false`, `0`, and `""`:

```gene runnable
(fn keep_positive [n] (if (> n 0) n else nil))
[($map [1 2 3] (fn [n] (* n 10)))
 ($filter [1 2 3 4] (fn [n] (> n 2)))
 ($map [-1 2] keep_positive)
 ($filter_map [-1 2] keep_positive)]
# [[10 20 30] [3 4] [nil 2] [2]]
```

A Path works as the function, which reads a field from each item:

```gene runnable
(let people [{^name "Ada"} {^name "Grace"}])
($map people /name)
# ["Ada" "Grace"]
```

`$each` runs a function for its effect on each item and returns `nil`.
