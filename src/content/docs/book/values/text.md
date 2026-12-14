# Text

A string is written in double quotes. An interpolated string starts with
`$`. `${name}` inserts a value, and `$(…)` inserts the result of a call:

```gene runnable
(let name "Ada")
(let visits 2)
$"Hello, ${name}; visit $(+ visits 1)"
# "Hello, Ada; visit 3"
```

Interpolation is the usual way to build a string. It reads as an ordinary
call to `$to_str`, which joins its arguments with no separator:
`$"a${b}c"` is `($to_str "a" b "c")`.

Strings answer messages for common operations: `split`, `trim`, `lower`,
`upper`, `contains?`, `starts_with?`, `ends_with?`, and `empty?`:

```gene runnable
(let names ("Ada,Grace" .split ","))
[(names .get 1) (names .join " & ") (" ok " .trim) ("Ada" .lower)]
# ["Grace" "Ada & Grace" "ok" "ada"]
```

A string's length depends on the unit, so there is no plain `size`.
`byte_size` counts UTF-8 bytes, `$chars` splits into code points, and
`$graphemes` splits into user-perceived characters:

```gene runnable
(let word "héllo")
[word/.byte_size ($size ($chars word))]
# [6 5]
```

> **Watch out:** `("abc" .size)` fails with `no message 'size' on Str`.
> Choose the unit: `byte_size`, `$chars`, or `$graphemes`.

> **Watch out:** a string literal inside `${…}` ends the interpolation early.
> `$"n: ${($str/join xs ",")}"` is a read error,
> `unterminated interpolation '{...'`. Bind the literal to a name first, or
> use a triple-quoted string, which allows it:
> `$"""n: ${($str/join xs ", ")}"""`.
