# Nodes as data

A node has a head, properties, and body items. Quoting keeps it as data.
`.head` and `.body` read its anatomy, a name in a path reads a property, and
the map family reads its properties:

```gene runnable
(let task (quote (task ^done false "Write docs")))
[task/.head task/done task/.body ($map_size task)]
# [task false ["Write docs"] 1]
```

`$head`, `$props`, `$body`, and `$meta` return the four parts. Metadata
(`@source "x"`) rides along with a value but is ignored by `==`.

> **Watch out:** a name in a path always reads a property, never the
> anatomy: `task/body` reads a property named `body`. Use `task/.body`.
