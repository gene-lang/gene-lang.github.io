# Quoting

Gene code is made of nodes, the same values a program uses as data. `quote`
returns a form as a node instead of running it:

```gene runnable
(let form (quote (+ 1 2)))
[form ($head form) ($body form)]
# [(+ 1 2) + [1 2]]
```

A quoted form can be inspected and changed like any node
([Nodes as data](/docs/book/collections/nodes_as_data)).

> **Watch out:** a quoted literal is one value, shared by every run of the
> code that holds it. A function that pushes onto `(quote (do))` adds to the
> same node on each call, so the second call returns `(do 1 2)`. Build a fresh
> node with a template instead.
