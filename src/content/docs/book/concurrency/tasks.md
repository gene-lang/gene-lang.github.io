# Tasks

`spawn` starts an expression as a task and returns a `Task` at once. `await`
waits for the task and gives its value. `scope` owns the tasks spawned
inside it:

```gene runnable
(scope
  (let left (spawn (+ 10 20)))
  (let right (spawn (+ 30 40)))
  (+ (await left) (await right)))
# 100
```

- When the scope's body finishes normally, the scope waits for its tasks
  before it returns.
- When the body fails, the scope cancels the tasks still running, waits for
  their cleanup, and then lets the failure continue.
- So no task outlives the scope that started it, unless it was started
  detached on purpose.

`await` raises the task's failure in the awaiting code, so errors handle as
they would in a direct call:

```gene runnable
(type Boom : Error)
(try
  (scope
    (let task (spawn (fail (Boom ^_msg "worker failed"))))
    (await task))
  catch Boom $err/.message)
# "worker failed"
```

`(task .join)` waits without raising, and returns a `TaskOutcome`: `ok`,
`error`, `fault`, or `cancelled`. `task/.done?` tests whether the task has
finished without waiting:

```gene runnable
(scope
  (let task (spawn 5))
  [(task .join) task/.done?])
# [#(TaskOutcome/ok 5) true]
```

Tasks are concurrent, which is not the same as each running on its own OS
thread. Tasks on one lane take turns, switching only where a task waits or
at a function call or loop iteration once its time slice is spent.
