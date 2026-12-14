# Equality

`==` compares structure, and `same?` compares identity. Metadata does not
take part in `==`:

```gene runnable
(let a [1 2])
[(== a [1 2]) (same? a [1 2]) (same? a a) (== 1 1.0)]
# [true false true false]
```

`==` never converts between types, so the Int `1` and the F64 `1.0` differ,
and so do a symbol and a string.
