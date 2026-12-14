# Code is data

A node has a head, named properties, and positional body items. Quoting a
form keeps it as a node instead of running it:

```gene runnable
(let form (quote (+ 1 2)))
[($head form) ($body form)]
# [+ [1 2]]
```

The same shape holds application data, syntax, and templates, so the same
operations work on all three. Macros build on this
([Code as data](/docs/book/code_as_data)).
