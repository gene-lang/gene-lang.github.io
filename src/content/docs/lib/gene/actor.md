# actor — Actors: stateful processes that handle one message at a time and return a next-state step.

Actors: stateful processes that handle one message at a time and return a next-state step.

Built in as `$actor/…`.

## Functions

- [$actor/continue](/docs/lib/gene/actor/continue) — Returns the step that keeps an actor running with state as its new state; a ^handle function… (372 B)
- [$actor/spawn](/docs/lib/gene/actor/spawn) — Starts an actor from an ^init function, which returns the first state, and a ^handle function… (491 B)
- [$actor/stop](/docs/lib/gene/actor/stop) (38 B)
