# Paths

A path reads through data with `/`:

- a name segment reads a property;
- an Int segment reads a position, and negative positions count from the
  end;
- `%` evaluates a segment;
- `.x` sends a zero-argument message.

```gene runnable
(let person {^name "Ada" ^roles ["reader" "writer"]})
(let field "name")
[person/name person/roles/0 person/roles/-1 person/%field person/roles/.size]
# ["Ada" "reader" "writer" "Ada" 2]
```

A send with arguments keeps its parentheses: `(person/roles .get 1)`. For a
zero-argument send on a simple symbol or path receiver, prefer the path
spelling: `person/.name` reads more directly than `(person .name)`. A literal
or computed receiver keeps the explicit send (`([1 2] .size)`,
`((make_person) .name)`), and a parent dispatch keeps `(super .x)`.

> **Watch out:** a path cannot be glued to a closing bracket.
> `(get_person)/name` and `[1 2]/.size` are read errors,
> `a path cannot follow ')' without whitespace`. Write a Path call,
> `(/name (get_person))`, or a send, `([1 2] .size)`, or bind the value
> first.

> **Watch out:** `(xs/.push 3)` is not `(xs .push 3)`. It sends `push` with
> no arguments and then calls the result, so it fails with
> `List/push expects 2 arguments, got 1`. The `/.` shortcut takes no
> arguments.
