# Maps

A property map, `{^name "Ada"}`, has symbols for keys. A general Map,
`{{"red" : 1 2 : "two"}}`, takes keys of any type. Both answer the same
messages:

```gene runnable
(let m {^name "Ada"})
(m .put "role" "admin")
[(m .get "name") ($has_key? m "role") m/.size (m .assoc "x" 1) m]
# ["Ada" true 2 {^name "Ada" ^role "admin" ^x 1} {^name "Ada" ^role "admin"}]
```

- `get` reads a key and `put` writes one. `delete` removes a key and returns
  the removed value.
- `assoc` and `dissoc` return a new Map and leave the original alone.
- A property map takes its key as a string or a symbol.
- `$has_key?` tells a stored `nil` from a missing key.

> **Watch out:** a property map's keys are symbols, and a symbol never
> equals a string. When you iterate over a Map, convert a key with
> `$to_str` before comparing it with a string.
