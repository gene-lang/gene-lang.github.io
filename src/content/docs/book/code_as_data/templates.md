# Templates

A backquote starts a template: a quoted form with holes. `%x` fills a hole
with the value of `x`, and `%xs...` splices the items of a List in place:

```gene runnable
(let x 5)
(let forms [(quote (a)) (quote (b))])
[`(+ %x 1) `(do %forms...)]
# [(+ 5 1) (do (a) (b))]
```

A template builds a new node each time it runs, so the shared-literal
problem above does not arise.

> **Watch out:** `%(…)` is a call. `` `(do %(env/code)...) `` calls
> `env/code` and fails with `value is List, which is not callable`. A path
> splices without parentheses: `` `(do %env/code...) ``. A splice takes a
> name: `%(mk)...` with a callable `mk` puts the whole list in and leaves
> `...` as a literal symbol, so bind the value and write `%v...`.
