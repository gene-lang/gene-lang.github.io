# Macros

A macro runs ordinary Gene code at compile time and returns the code to put
in its place. A backquoted template is the usual way to build that code:

```gene runnable
(macro unless [condition body...]
  `(if_not %condition %body...))

(var count 0)
(unless false (set count 1))
count
# 1
```
