# Messages

A `message` inside a type gives it behavior. `self` is the receiver, and a
dot sends the message:

```gene runnable
(type Person ^props {^name Str}
  (message greet [] : Str
    $"Hello, ${self/name}!")
  (message greet_with [greeting : Str] : Str
    $"${greeting}, ${self/name}!"))
(let ada (Person ^name "Ada"))
[(ada .greet) ada/.greet (ada .greet_with "Hi")]
# ["Hello, Ada!" "Hello, Ada!" "Hi, Ada!"]
```

`ada/.greet` is the short form of a send with no arguments. A send with
arguments keeps its parentheses.

> **Watch out:** a send only finds messages. `(ada .shout)` fails with
> `no message 'shout' on Person` even when a function named `shout` is in
> scope; call a function as `(shout ada)`.
