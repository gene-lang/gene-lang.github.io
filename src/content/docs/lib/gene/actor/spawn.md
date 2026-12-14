# $actor/spawn

```gene
$actor/spawn [^init ^handle ^mailbox = nil ^type = nil]
```

Starts an actor from an `^init` function, which returns the first state, and a `^handle` function, which receives the context, the state, and a message and returns the next step; returns the actor.

**See also:** [book/concurrency/actors](/docs/book/concurrency/actors)

**Introduced in:** [`book/concurrency/actors`](/docs/book/concurrency/actors)

**Source:** `src/gene/lib/actor.doc.gene:10`
