# $event/Bus

```gene
$event/Bus
```

An event bus: `($event/Bus)` makes one, `.subscribe` registers a handler for an event type and its subtypes, `.publish` delivers an immutable snapshot of an event, and `.close` releases the handlers.

**See also:** [book/concurrency/events](/docs/book/concurrency/events)

**Introduced in:** [`book/concurrency/events`](/docs/book/concurrency/events)

## Messages

- [event/Bus.close](/docs/lib/gene/event/~bus/close) (46 B)
- [event/Bus.closed?](/docs/lib/gene/event/~bus/closed~3f) (50 B)
- [event/Bus.emit](/docs/lib/gene/event/~bus/emit) (44 B)
- [event/Bus.publish](/docs/lib/gene/event/~bus/publish) (50 B)
- [event/Bus.subscribe](/docs/lib/gene/event/~bus/subscribe) (54 B)
- [event/Bus.subscription_count](/docs/lib/gene/event/~bus/subscription_count) (72 B)
