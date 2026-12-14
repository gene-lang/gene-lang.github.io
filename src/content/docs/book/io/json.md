# JSON

`$json/parse` reads JSON into Gene values, and `$json/stringify` writes it.
A JSON object becomes a property map, and `null` becomes `nil`:

```gene runnable
(import $json/[parse stringify])
(let data (parse "{\"name\":\"Ada\",\"scores\":[3,5]}"))
[data/name data/scores (stringify {^ok true ^missing nil})]
# ["Ada" [3 5] "{\"ok\":true,\"missing\":null}"]
```

Invalid input raises a `JsonError` that names the offset. For input from an
untrusted peer, `(parse text ^^strict ^max_depth 16)` also rejects repeated
keys and invalid UTF-8, and bounds the nesting. `^^omit_nil` on
`stringify` leaves out keys whose value is `nil`. `^indent` re-indents with
that many spaces per level, from 0 (compact, the default) through 64:

```gene runnable
(import $json/[stringify])
(stringify {^a [1 2]} ^indent 2)
# "{\n  \"a\": [\n    1,\n    2\n  ]\n}"
```
