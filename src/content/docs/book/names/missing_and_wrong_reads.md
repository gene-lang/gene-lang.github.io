# Missing and wrong reads

A path step that finds nothing reads `nil`: a missing key, a position past
the end, an optional field left out, or a name or index read through `nil`.
A missing lookup ends a plain path. A message stage dispatches on a stored
`nil` like a parenthesized send. Use `?.` to skip dispatch on a `nil`
receiver. A step that
cannot be right raises a `Fault` instead:

- a name that the value's type does not declare;
- a name segment through a value with no fields, such as an Int, a Str, or
  a List;
- an Int segment on a Map, which has no positions;
- any segment on a Stream.

```gene runnable
(type P ^props {^name Str ^age Int?})
(let p (P ^name "Ada"))
[p/age
 ($has_key? p "nmae")
 (try p/nmae catch Fault "raised")
 (try (let n 6) n/b catch Fault "raised")]
# [nil false "raised" "raised"]
```

The two failures above read `P has no field 'nmae'` and
`Int has no fields, so 'b' cannot be read through a path`. `$has_key?` tests
for a key without raising. A Map's keys are read by message, as in
`(m .get k)`.

> **Why:** a misspelled field that read as `nil` would fail later, wherever
> the `nil` was used. Raising at the read points at the typo. A `Fault` marks
> a defect, so `catch Error` does not catch it.
