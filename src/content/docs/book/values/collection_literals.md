# Collection literals

| Literal | Value |
| --- | --- |
| `[1 2 3]` | a List |
| `{^name "Ada" ^active true}` | a property map, with named keys |
| `{{"red" : 1 "blue" : 2}}` | a general Map, with keys of any type |
| `#[1 2 3]`, `#{^name "Ada"}` | immutable versions of the two above |
| `(quote (task ^!done "Write docs"))` | a node, kept as data |

In a property map or a node, `^^active` is short for `^active true`, and
`^!active` for `^active false`:

```gene runnable
(let xs [1 2 3])
(xs .push 4)
[xs {^^active ^!archived} #[1 2]]
# [[1 2 3 4] {^^active ^!archived} #[1 2]]
```

`let` fixes the binding, not the value, so the List bound to `xs` can still
grow. An immutable literal cannot: `(#[1 2] .push 3)` fails with
`cannot mutate immutable List`. Collections have a chapter of their own
([Collections and streams](/docs/book/collections)).
