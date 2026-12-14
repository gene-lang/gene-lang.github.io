# The standard library

The standard library lives in the global namespace `gene`, and `$x` is short
for `gene/x`. Root functions such as `$println` and `$map` sit directly
under it, and libraries such as `$str` and `$json` are namespaces inside it:

```gene runnable
[($str/upper "ada") (gene/str/upper "ada")]
# ["ADA" "ADA"]
```

`import` binds names from a namespace into the current module, so they can
be called without the prefix:

```gene runnable
(import $str/[join split])
(join (split "a,b,c" ",") " ")
# "a b c"
```

> **Watch out:** a standard name without `$` or an import is undefined. A
> bare `(println "hi")` fails with `undefined symbol: println`; write
> `($println "hi")`.

The library reference lists every standard name, one entry per name
(`lib/gene/str/join` for `$str/join`).
