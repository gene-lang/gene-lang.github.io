# Booleans and truthiness

The booleans are `true` and `false`. Only `false` and `nil` count as false
in a condition. Every other value counts as true, including `""`, `0`, and
`[]`:

```gene runnable
[(if "" "yes" else "no") (if 0 "yes" else "no") (if nil "yes" else "no")]
# ["yes" "yes" "no"]
```

`!` negates. `&&` and `||` stop at the first operand that decides the result
and return that operand:

```gene runnable
[(! nil) (&& true 1) (&& nil 1) (|| nil 2)]
# [true 1 nil 2]
```

> **Watch out:** there is no `and` or `or`. `(and true false)` fails with
> `undefined symbol: and`; write `&&` and `||`.

> **Watch out:** an emptiness test carried over from Python or JavaScript
> never fires, because `""` and `[]` count as true. Test explicitly:
> `(== s "")`, `s/.empty?`, or `xs/.empty?`.
