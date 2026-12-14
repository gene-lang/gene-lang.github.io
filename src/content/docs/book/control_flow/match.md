# match

`match` evaluates a value once and compares it with each `when` arm in order.
Each `when` takes one pattern followed by one or more expressions, and a
final `else` handles the rest:

```gene runnable
(fn number_label [x : Int] : Str
  (match x
    when 1 "one"
    when 2 "two"
    else "other"))
[(number_label 2) (number_label 9)]
# ["two" "other"]
```

Prefer `match` to a chain of `==` tests on the same value.

> **Watch out:** `match` needs a final `else` or an arm that always matches,
> such as `when _ …`. Without one, it fails to compile with
> `match is not exhaustive; add else, a binding arm, or ^!exhaustive`.

To leave a `match` partial on purpose, write `^!exhaustive` before the value.
An unmatched value then raises `MatchFault: no matching pattern`:

```gene
(match value ^!exhaustive
  when 1 "one"
  when 2 "two")
```
