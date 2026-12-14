# Panics and assertions

`(panic value)` raises a `Panic` carrying the value. It is a Fault, for a
state the program cannot continue from:

```gene runnable
(try (panic 42)
  catch Panic $err/value)
# 42
```

`$assert` checks an assumption. It returns `nil` when the condition holds,
and otherwise raises an `AssertionFault` with the message:

```gene runnable
($assert (== (+ 1 1) 2) "addition works")
# nil
```
