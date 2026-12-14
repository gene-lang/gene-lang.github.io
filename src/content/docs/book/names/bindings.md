# Bindings

`let` binds a name once. `var` makes a binding that `set` can change.
`const` declares a constant at module or namespace level. Any of them can
carry a type annotation before the value:

```gene runnable
(let name "Ada")
(var visits : Int 0)
(set visits (+ visits 1))
(const limit : Int 100)
[name visits limit]
# ["Ada" 1 100]
```

- A binding takes at most one value, and a binding declared without one
  holds `nil`.
- An annotated `var` checks every `set`: `(set visits "x")` fails with
  `set 'visits' expected Int, got Str`.
- `let` fixes the binding, not the value. A List bound with `let` can still
  change; `$freeze` makes a value immutable.

> **Watch out:** `set` on a `let` binding fails with
> `cannot set 'name': let, const, and named declarations … are fixed
> bindings`. Declare the name with `var` if it must change.

> **Watch out:** `const` belongs at module or namespace level. Inside a
> function it fails with `const is a module-level declaration and cannot
> appear inside a function`; use `let`.
