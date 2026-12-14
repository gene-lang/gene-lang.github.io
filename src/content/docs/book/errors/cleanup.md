# Cleanup

`ensure` runs on the way out of a `try` whether the body succeeded or failed.
`unwind` runs only when the `try` is left by a failure. They come after the
`catch` clauses, `unwind` first:

```gene runnable
(type E : Error)
(var log [])
(try
  (try (fail (E ^_msg "boom"))
    unwind (log .push "undo partial work")
    ensure (log .push "release"))
  catch E (log .push $"handled ${$err/.message}"))
log
# ["undo partial work" "release" "handled boom"]
```
