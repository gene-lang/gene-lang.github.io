# Patterns

A pattern matches a shape and binds names to its parts.

- A literal matches an equal value.
- A name matches anything and binds it, and `_` matches anything without
  binding.
- A list pattern matches a List item by item, and a final `rest...` collects
  the items left over.

```gene runnable
(fn describe [values] : Str
  (match values
    when [] "empty"
    when [only] $"one: ${only}"
    when [first rest...] $"first=${first}, then $($size rest) more"
    else "not a list"))
[(describe []) (describe [7]) (describe [10 20 30])]
# ["empty" "one: 7" "first=10, then 2 more"]
```

Property maps, typed values, and nodes match by their fields. `%name`
compares with the value of an existing binding instead of binding a new
name:

```gene runnable
(type Point ^props {^x Int ^y Int})
(let origin_x 0)
(fn place [p] : Str
  (match p
    when (Point ^x %origin_x ^y y) $"on the y axis at ${y}"
    when (Point ^x x) $"at x=${x}"
    when {^name name} $"named ${name}"
    else "unknown"))
[(place (Point ^x 0 ^y 4)) (place (Point ^x 3 ^y 1)) (place {^name "Ada"})]
# ["on the y axis at 4" "at x=3" "named Ada"]
```

A field a pattern names must be there: a missing optional field does not
match by binding `nil`. The same patterns destructure in `let`:

```gene runnable
(let [first second] [1 2])
[second first]
# [2 1]
```
