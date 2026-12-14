# Inheritance

A type may have one parent, written `: Parent` after its name. It inherits
the parent's fields and messages. Replacing an inherited message requires
`^^override`, and `super` sends to the parent's version:

```gene runnable
(type Animal ^props {^name Str}
  (message speak [] : Str self/name))
(type Dog : Animal ^props {^breed Str}
  (message speak [] : Str ^^override
    $"$(super .speak): woof"))
(let rex (Dog ^name "Rex" ^breed "lab"))
[(rex .speak) rex/breed]
# ["Rex: woof" "lab"]
```

> **Watch out:** without `^^override`, the replacement fails with
> `type message Dog/speak requires ^^override`. The flag makes every
> replacement deliberate.

`Self` in a signature names the type that declared the message, and an
inherited message keeps it. Here a `Pup` compares itself with any `Dog`:

```gene runnable
(type Dog ^props {^name Str}
  (message same_name [other : Self] : Bool
    (== self/name other/name)))
(type Pup : Dog ^props {})
((Pup ^name "Rex") .same_name (Dog ^name "Rex"))
# true
```
