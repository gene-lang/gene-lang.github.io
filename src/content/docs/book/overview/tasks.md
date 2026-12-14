# Tasks

A `scope` owns the tasks spawned inside it. It waits for them on the way out,
and if one fails it cancels the rest:

```gene runnable
(scope
  (let left (spawn (+ 10 20)))
  (let right (spawn (+ 30 40)))
  (+ (await left) (await right)))
# 100
```

Channels and actors add explicit communication
([Tasks, channels, and actors](/docs/book/concurrency)).
