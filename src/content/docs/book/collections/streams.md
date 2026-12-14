# Streams

A Stream produces items one at a time, when they are pulled. `.to_stream`
makes one from a List, `$range` makes one over Ints, and `.next` pulls an
item:

```gene runnable
(let s ([1 2 3] .to_stream))
[s/.next s/.next (($range 0 3) -> $into [])]
# [1 2 [0 1 2]]
```

`$take` bounds how many items are pulled, and `.close` ends a Stream early.
Closing runs the cleanup of anything the Stream holds open.
