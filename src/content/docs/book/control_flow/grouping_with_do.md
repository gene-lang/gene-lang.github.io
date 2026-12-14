# Grouping with do

`do` runs its forms in order and returns the value of the last one:

```gene runnable
(do (let a 2) (* a 21))
# 42
```

Most forms that take a body, such as a function or an `if` arm, already
accept several expressions, so `do` is needed only where exactly one form is
expected.
