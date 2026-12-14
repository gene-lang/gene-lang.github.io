# The REPL

`gene repl` reads source from standard input, a line at a time, and prints
each result. Bindings carry over from line to line:

```console
$ printf '(+ 1 2)\n(let a 5)\n(* a 2)\n' | gene repl
3
5
10
```
