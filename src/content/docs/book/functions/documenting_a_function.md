# Documenting a function

`@doc` attaches a description to a function, and `$runtime/signature`
describes a function without calling it, its `@doc` included:

```gene runnable
(fn greet [name : Str ^ending : Str = "!"] : Str
  @doc "Greet someone by name."
  $"Hello, ${name}${ending}")
(let signature ($runtime/signature greet))
[signature/name signature/doc signature/result]
# ["greet" "Greet someone by name." Str]
```

The library reference is built from these descriptions.
