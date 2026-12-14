# Type expressions

| Expression | Accepts |
| --- | --- |
| `Int`, `F64`, `Str`, `Bool`, `Sym`, `Char` | that kind of value |
| `(List Str)`, `(Map Str Int)` | a collection of those items |
| `(Stream Int Never)` | a Stream of Ints whose production raises nothing; the second type is the error type |
| `(| Int Str)` | either type |
| `Str?` | a `Str` or `nil` |
| `Present` | any value except `nil` |
| `Any` | any value |
| `Nil` | only `nil`; as a result type, "returns nothing" |
| `Self` | the declaring type, in a message signature |

`(alias Name Str)` gives a type expression a name. A record or enum's name is
itself a type expression. The alias is checked wherever the type is used, so
an annotation can name a shape once:

```gene runnable
(alias Name Str)
(fn greet [who : Name] : Str who)
(greet "Ada")
# "Ada"
```

> **Watch out:** `Any` and `Never` exist only in annotations. `(var a Any)`
> fails with `undefined symbol: Any`.

Annotations are checked when a value crosses them, including the items of a
collection: `(Person ^tags [1])` against `^tags (List Str)` fails with
`expected (List Str), got (List Int)`.

> **Why:** Gene has no `cast`. A value whose type is not known yet, such as
> one typed `Any`, is checked when it reaches an annotation, so
> `(let n : Int x)` is already a checked narrowing: it either gives an Int or
> raises `var 'n' expected Int, got Str`.
