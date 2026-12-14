# Type annotations

`: T` after a parameter checks the argument, and `: T` after the parameter
list checks the result. Annotations are optional, and a function can have
some and not others:

```gene runnable
(fn square [n : Int] : Int (* n n))
(square 7)
# 49
```

A value that does not fit raises a `TypeFault` when it crosses the
annotation: `(square "x")` fails with `parameter 'n' expected Int, got Str`,
and a wrong result fails with `return from 'square' expected Int, got Str`.

Common type expressions are `Int`, `F64`, `Str`, `Bool`, `(List Int)`,
`(Map Str Int)`, `(| Int Str)` for "either", and `Int?` for "an Int or
`nil`". `Any` accepts every value. Types have a chapter of their own
([Types, messages, and protocols](/docs/book/types)).
