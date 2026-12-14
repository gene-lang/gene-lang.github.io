# eval

`eval` compiles and runs a syntax value in an environment given with `^in`.
`(env ^bindings {…})` makes one with extra names:

```gene runnable
(let e (env ^bindings {^value 20}))
(eval (quote (+ value 2)) ^in e)
# 22
```

`^in` is required: `(eval form)` fails with `eval requires ^in Env`.

> **Watch out:** an Env is not a sandbox. Evaluated code can use any
> namespace the surrounding code can, including `$fs` and `$os`. To run
> untrusted code, use the sandbox loader, which grants a module only the
> namespaces it names.
