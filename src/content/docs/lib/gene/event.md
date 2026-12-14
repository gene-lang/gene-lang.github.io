# event — Typed event buses, subscriptions, and event sinks.

Typed event buses, subscriptions, and event sinks.

Built in as `$event/…`.

## Types

- [$event/Bus](/docs/lib/gene/event/~bus) — An event bus: ($event/Bus) makes one, .subscribe registers a handler for an event type and its…
- [$event/CompositeSink](/docs/lib/gene/event/~composite~sink)
- [$event/ErrorPolicy](/docs/lib/gene/event/~error~policy)
- [$event/Event](/docs/lib/gene/event/~event) — The parent type of events; declare an event as (type T : $event/Event …) so a bus can deliver it.
- [$event/EventBusClosedError](/docs/lib/gene/event/~event~bus~closed~error)
- [$event/EventFrozenError](/docs/lib/gene/event/~event~frozen~error)
- [$event/EventPublishError](/docs/lib/gene/event/~event~publish~error)
- [$event/EventRecursionError](/docs/lib/gene/event/~event~recursion~error)
- [$event/EventTypeError](/docs/lib/gene/event/~event~type~error)
- [$event/Matcher](/docs/lib/gene/event/~matcher)
- [$event/NullSink](/docs/lib/gene/event/~null~sink)
- [$event/PublishResult](/docs/lib/gene/event/~publish~result)
- [$event/RecordingSink](/docs/lib/gene/event/~recording~sink)
- [$event/Subscription](/docs/lib/gene/event/~subscription)
- [$event/SubscriptionError](/docs/lib/gene/event/~subscription~error)

## Protocols

- [$event/EventSink](/docs/lib/gene/event/~event~sink)

## Functions

- [$event/exact](/docs/lib/gene/event/exact)
