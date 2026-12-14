# Fexprs

A function whose name ends in `!` is an fexpr. It receives its arguments as
syntax at run time and decides what to evaluate. `caller_env` is the
caller's environment, for evaluating chosen syntax there:

```gene runnable
(fn twice! [form]
  (* 2 (eval form ^in caller_env)))
(let x 21)
[(twice! x) (twice! (+ x 1))]
# [42 44]
```

An fexpr's evaluation works on a copy of the caller's bindings. A `set` it
evaluates does not change the caller's variable, and it cannot `return`,
`break`, or `continue` on the caller's behalf. Mutable values, such as a
Cell, are shared as usual.
