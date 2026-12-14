# Types and messages

A type can carry behavior. A dot sends a message to a receiver:

```gene runnable
(type Person ^props {^name Str}
  (message greet [] : Str
    $"Hello, ${self/name}!"))

((Person ^name "Ada") .greet)
# "Hello, Ada!"
```

`$"…${…}"` builds a string by interpolation. Protocols let unrelated types
provide the same messages ([Types, messages, and protocols](/docs/book/types)).
