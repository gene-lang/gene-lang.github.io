# Channels

A channel carries values between tasks in order. `^capacity` bounds how many
values it buffers. `send` waits while the channel is full, and `recv` waits
while it is empty:

```gene runnable
(scope
  (let box ($channel ^capacity 2))
  (spawn (do
    (box .send 1)
    (box .send 2)
    box/.close))
  [box/.recv box/.recv])
# [1 2]
```

> **Watch out:** `spawn` takes one expression. `(spawn a b)` fails with
> `spawn expects one expression`; group several with `do`.

- `try_send` and `try_recv` never wait. `try_send` returns `false` when the
  channel is full, and `try_recv` returns a `TryRecv` value.
- `close` ends the channel. A `recv` on a closed, empty channel raises
  `ChannelClosed`.

```gene runnable
(let box ($channel ^capacity 1))
[(box .try_send 1) (box .try_send 2) box/.try_recv]
# [true false #(TryRecv/value 1)]
```

> **Watch out:** the capacity is a named argument. `($channel 2)` fails with
> `channel expects no positional arguments`; write `($channel ^capacity 2)`.

Values sent through channels and to actors must be safe to share (`Send`):
immutable data, or values of a type that declares `^impl [Send]`.
