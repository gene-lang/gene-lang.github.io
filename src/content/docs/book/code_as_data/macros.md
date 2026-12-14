# Macros

A macro receives its arguments as unevaluated syntax, runs ordinary Gene code
at compile time, and returns the code that replaces the call:

```gene runnable
(macro unless [condition body...]
  `(if_not %condition %body...))
(var value 0)
(unless false (set value 1))
value
# 1
```

The macro's body is ordinary Gene, so a template is only one way to produce
the result. This macro computes a number during expansion:

```gene runnable
(macro add_one [x] (+ x 1))
(add_one 2)
# 3
```

- Names in the macro's body resolve where the macro is defined.
- Names in the code it returns resolve where the macro is called.
- A macro defined at module level expands when the module compiles.
- A macro defined inside a function expands each time its call runs, and can
  read that function's locals:

```gene runnable
(fn f [n]
  (macro m [] (+ n 1))
  (m))
[(f 2) (f 9)]
# [3 10]
```

A local macro compiles its expansion on every call, so prefer a module-level
macro on a hot path.
