# if

`if` takes a condition and an arm, and the arm's last value is the result.
`else` opens the alternative, and `elif` adds another condition:

```gene runnable
(fn sign [n : Int] : Str
  (if (< n 0)
    "negative"
    elif (== n 0) "zero"
    else "positive"))
[(sign -3) (sign 0) (sign 5)]
# ["negative" "zero" "positive"]
```

- The condition is exactly one form, and the arm starts right after it.
- An arm holds one or more expressions, so nothing extra is needed to run
  several.
- `elif` and `else` are bare symbols among `if`'s own items, not
  parenthesized clauses.
- With no `else`, a false condition gives `nil`.
- Only `false` and `nil` count as false ([Booleans and
  truthiness](/docs/book/values/booleans_and_truthiness)).

Prefer an `elif` chain to an `if` nested in the `else` arm: the chain stays
at one indentation and reads top to bottom.

> **Watch out:** `(if c a b)` is one arm of two expressions, not a choice
> between `a` and `b`. When `c` holds, both run; when it does not, the result
> is `nil`. Write `(if c a else b)`.

> **Watch out:** a parenthesized `(else …)` or `(elif …)` is not a marker.
> `(if c 1 (else 2))` fails with `grouped clause syntax was removed; write
> flat arms`.

`(if c else x)` runs `x` only when `c` is false. `if_not` is the guard form
for that case. Its forms all run when the condition is false, and it has no
`else`:

```gene runnable
(var log [])
(if_not (> 1 2) (log .push "checked") (log .push "logged"))
log
# ["checked" "logged"]
```

> **Watch out:** `(if_not c a b)` is not a two-way choice either. Every form
> after the condition is its body, so `(if_not false true false)` is `false`.
