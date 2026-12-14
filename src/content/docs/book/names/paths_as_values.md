# Paths as values

A path with a leading slash is a `Path` value. It is callable, and it works
anywhere a function does:

```gene runnable
(let data {^a {^b [10 20 30]}})
(let people [{^name "Ada"} {^name "Grace"}])
[(/a/b/1 data) ((Path "a" "b" 1) data) ($map people /name)]
# [20 20 ["Ada" "Grace"]]
```

`(Path "a" "b" 1)` builds the same Path from its segments.
