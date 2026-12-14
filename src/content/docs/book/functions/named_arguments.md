# Named arguments

A parameter written with `^` is passed by name, at the declaration and at the
call:

```gene runnable
(fn greet [name : Str ^ending : Str = "!"] : Str
  $"Hello, ${name}${ending}")
[(greet "Ada") (greet "Ada" ^ending "?")]
# ["Hello, Ada!" "Hello, Ada?"]
```

- Named arguments can come anywhere in the call.
- A named parameter without a default must be passed:
  `function 'greet' missing named argument: ending`.
- A name after the named parameter gives it a different local name:
  `[^from start]` is passed as `^from` and read as `start`.

> **Watch out:** that local-name rule means a comma matters in a parameter
> list. `[^from start]` is one named parameter, while `[^from, start]` is a
> named `from` followed by a positional `start`.
