# $event/Bus

```gene
$event/Bus
```

An event bus: `($event/Bus)` makes one, `.subscribe` registers a handler for an event type and its subtypes, `.publish` delivers an immutable snapshot of an event, and `.close` releases the handlers.

**See also:** [book/concurrency/events](/docs/book/concurrency/events)

**Introduced in:** [`book/concurrency/events`](/docs/book/concurrency/events)

## Messages

- [event/Bus.close](/docs/lib/gene/event/~bus/close)
- [event/Bus.closed?](/docs/lib/gene/event/~bus/closed~3f)
- [event/Bus.emit](/docs/lib/gene/event/~bus/emit)
- [event/Bus.publish](/docs/lib/gene/event/~bus/publish)
- [event/Bus.subscribe](/docs/lib/gene/event/~bus/subscribe)
- [event/Bus.subscription_count](/docs/lib/gene/event/~bus/subscription_count)
