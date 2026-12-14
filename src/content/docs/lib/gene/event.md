# event — Typed event buses, subscriptions, and event sinks.

Typed event buses, subscriptions, and event sinks.

Built in as `$event/…`.

## Types

- [$event/Bus](/docs/lib/gene/event/~bus) — An event bus: ($event/Bus) makes one, .subscribe registers a handler for an event type and its… (700 B)
- [$event/CompositeSink](/docs/lib/gene/event/~composite~sink) (190 B)
- [$event/ErrorPolicy](/docs/lib/gene/event/~error~policy) (52 B)
- [$event/Event](/docs/lib/gene/event/~event) — The parent type of events; declare an event as (type T : $event/Event …) so a bus can deliver it. (306 B)
- [$event/EventBusClosedError](/docs/lib/gene/event/~event~bus~closed~error) (200 B)
- [$event/EventFrozenError](/docs/lib/gene/event/~event~frozen~error) (188 B)
- [$event/EventPublishError](/docs/lib/gene/event/~event~publish~error) (192 B)
- [$event/EventRecursionError](/docs/lib/gene/event/~event~recursion~error) (200 B)
- [$event/EventTypeError](/docs/lib/gene/event/~event~type~error) (180 B)
- [$event/Matcher](/docs/lib/gene/event/~matcher) (44 B)
- [$event/NullSink](/docs/lib/gene/event/~null~sink) (109 B)
- [$event/PublishResult](/docs/lib/gene/event/~publish~result) (56 B)
- [$event/RecordingSink](/docs/lib/gene/event/~recording~sink) (253 B)
- [$event/Subscription](/docs/lib/gene/event/~subscription) (192 B)
- [$event/SubscriptionError](/docs/lib/gene/event/~subscription~error) (192 B)

## Protocols

- [$event/EventSink](/docs/lib/gene/event/~event~sink) (147 B)

## Functions

- [$event/exact](/docs/lib/gene/event/exact) (40 B)
