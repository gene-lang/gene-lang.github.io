# Constructors

Direct construction fills in the fields and runs no code. For setup logic,
declare a `ctor` and construct with `new`:

```gene runnable
(type Counter ^props {^value Int}
  (ctor [start : Int = 0]
    (set self/value start))
  (message add [amount : Int] : Int
    (set self/value (+ self/value amount))))
(let counter (new Counter 5))
(counter .add 3)
# 8
```

> **Watch out:** `(Counter ^value 3)` never runs the `ctor`, and `new` is the
> only way to run it. Neither is a fallback for the other.
