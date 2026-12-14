# Symbols and characters

A symbol (`Sym`) is a name used as a value. `(quote ready)` makes one, and
`$to_sym` and `$to_str` convert between symbols and strings. A character
(`Char`) is written in single quotes, such as `'a'` or `'\n'`:

```gene runnable
[(quote ready) ($to_sym "ready") ($to_str (quote ready)) 'a']
# [ready ready "ready" 'a']
```

> **Watch out:** a symbol never equals a string: `(== (quote a) "a")` is
> `false`. Iterating over a Map gives its keys as symbols, so convert with
> `$to_str` before comparing a key with a string.
