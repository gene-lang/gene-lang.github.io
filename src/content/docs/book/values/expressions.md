# Expressions

An expression in parentheses is a call: the first item names the operation,
and the rest are its arguments. Arithmetic is written the same way, operator
first, and one call can take more than two arguments:

```gene runnable
[(+ 1 2 3) (* 6 7) (- 10 4) (< 1 2 3)]
# [6 42 6 true]
```

Whitespace separates items, and a comma may be used as a separator too:
`[1, 2, 3]` is `[1 2 3]`. `#` starts a comment to the end of the line, and
it needs a space after it. `#< … >#` is a block comment, and `#_` skips the
next form:

```gene runnable
#_ (this form is skipped)
(+ 1 #< a block comment ># 2)  # a line comment
# 3
```
