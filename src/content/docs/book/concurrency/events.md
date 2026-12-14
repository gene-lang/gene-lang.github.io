# Events

An event bus delivers each published event to the subscribers of its type,
and of its parent types:

```gene runnable
(type UserJoined : $event/Event ^props {^name Str})
(let seen ($cell []))
(let bus ($event/Bus))
(bus .subscribe UserJoined
  (fn [event] ((seen .get) .push event/name)))
(bus .publish (UserJoined ^name "Ada"))
(bus .close)
(seen .get)
# ["Ada"]
```

Publishing makes an immutable snapshot of the event. Cancel a subscription,
or close the bus, to release its handlers.
