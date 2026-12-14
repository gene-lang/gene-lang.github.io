# Evaluating an expression

`gene eval` reads source from an argument or from stdin and prints the value
of its last expression.

```sh
gene eval '(+ 1 2)'
# 3
gene eval '(let a 2) (* a 21)'
# 42
printf '%s\n' '(let a 2)' '(* a 21)' | gene eval
# 42
```

The source is read as a module located in the current directory, so imports
work as they do in a file: `^from "./helper"` loads `helper.gene` from there.
