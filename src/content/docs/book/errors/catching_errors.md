# Catching errors

`try` runs its body, and a `catch` clause names the type it handles. The
caught value is bound as `$err`, and `$err/.message` reads its message.
Clauses are tried in order, and the first one whose type covers the error
handles it:

```gene runnable
(type NotFound : Error)
(type Denied : Error)
(fn lookup [key : Str]
  (if (== key "secret") (fail (Denied ^_msg "no access"))
    elif (== key "") (fail (NotFound ^_msg "empty key"))
    else $"value of ${key}"))
(fn safe_lookup [key : Str]
  (try (lookup key)
    catch NotFound "missing"
    catch Denied $"refused: ${$err/.message}"))
[(safe_lookup "a") (safe_lookup "") (safe_lookup "secret")]
# ["value of a" "missing" "refused: no access"]
```

A `try` is an expression: it gives the body's value when nothing fails, or
the handling clause's value. `catch Error` handles every ordinary error, and
`(fail $err)` inside a clause raises the caught error again, unchanged.
