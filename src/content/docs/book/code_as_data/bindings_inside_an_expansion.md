# Bindings inside an expansion

Bindings that an expansion makes stay inside it. The caller's names are
unchanged afterwards:

```gene runnable
(macro with_value [name value body...]
  `(do (let %name %value) %body...))
(let answer 100)
[(with_value answer 21 (* answer 2)) answer]
# [42 100]
```

Names are not renamed automatically, so a template's own binding can capture
a name the caller passes in. When a template binds a name around caller
code, make the name with `$gensym`. It returns a symbol no caller code is
using, and it works only while a macro body runs:

```gene runnable
(macro swap [a b]
  (let tmp ($gensym "tmp"))
  `(do (var %tmp %a) (set %a %b) (set %b %tmp)))
(var tmp 1)
(var y 2)
(swap tmp y)
[tmp y]
# [2 1]
```

> **Why:** macro bodies are ordinary code, and expansions follow ordinary
> scoping. There is no separate macro language and no hidden renaming to learn,
> and `$gensym` is there for the one case that needs a fresh name.
