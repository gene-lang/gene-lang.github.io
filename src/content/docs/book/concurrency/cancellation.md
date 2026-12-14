# Cancellation

`task/.cancel` asks a task to stop. The task stops at its next wait, and its
`ensure` blocks run on the way out:

```gene runnable
(let cleaned ($cell false))
(scope
  (let task (spawn (try ($sleep 60_000) ensure (cleaned .set true))))
  ($sleep 1)
  task/.cancel)
cleaned/.get
# true
```

`$sleep` takes milliseconds. Cancellation is not an error: no `catch` clause
sees it, so a `catch Error` cannot swallow it, while `ensure` and `unwind`
still run.
