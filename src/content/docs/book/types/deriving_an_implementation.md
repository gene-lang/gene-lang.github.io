# Deriving an implementation

A protocol can supply a `derive` rule that builds an `impl` for every type
that names it in `^derive`. The rule receives the type and the requested
protocol, and returns an impl as quoted code. This is how a protocol gives a
whole family of types the same implementation:

```gene runnable
(protocol Labelled
  (message label [] : Str)
  (derive [t : Type, req]
    `(impl Labelled for %t
       (message label [] : Str self/name))))
(type Person ^props {^name Str} ^derive [Labelled])
((Person ^name "Ada") .Labelled:label)
# "Ada"
```

The generated impl exists only for the deriving type. Use `impl` when one
type needs a hand-written implementation; use `derive` when the protocol
itself knows how to build it. The rule returns quoted code, so
[Templates](/docs/book/code_as_data/templates) explains the `quasiquote` and `%`
spelling it uses.
