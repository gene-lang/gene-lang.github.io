# Wrapping with #@

`#@` reads the next two forms as a call of the first on the second, so
`#@f x` is `(f x)`. It is handy for wrapping an existing expression without
moving its parentheses:

```text
#@$println x     →  ($println x)
#@f #@g x        →  (f (g x))
[1 #@f x 3]      →  [1 (f x) 3]
```

`#@` always takes exactly two forms: `#@f x y` leaves `y` outside the call.
It is also how a function wraps another at its definition, as in
`(let cached #@memoize (fn [n] …))`.
