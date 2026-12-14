# Closures

A function made inside another keeps the bindings it uses, even after the
outer function returns:

```gene runnable
(fn make_counter []
  (var n 0)
  (fn [] (set n (+ n 1)) n))
(let next (make_counter))
(next)
(next)
(next)
# 3
```
