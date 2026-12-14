# Optional arguments

A parameter may be left out only when it declares a default with `=`. The
default is computed at each call and may use earlier parameters:

```gene runnable
(fn span [start = 0 width = (+ start 10)] [start width])
[(span) (span 5) (span 5 1)]
# [[0 10] [5 15] [5 1]]
```

A supplied `nil` is an argument, so it does not select the default:

```gene runnable
(fn age [value : Int? = 18] : Int? value)
[(age) (age nil) (age 25)]
# [18 nil 25]
```

> **Watch out:** `T?` says which values a parameter accepts, not whether it
> may be left out. `(fn a [x : Int?] x)` must still be called with an
> argument; `(a)` fails with `function 'a' expects 1..1 argument(s), got 0`.
> Write `[x : Int? = nil]` for a parameter callers may omit.

Optional positional parameters come after the required ones and cannot come
before a rest parameter.

> **Watch out:** a default value is evaluated in the function's scope, and a
> path is not allowed there: `(fn f [^v = s/a] v)` raises
> `undefined symbol: s/a`. Use a plain value, or compute the path in the body.
