# Tasks, channels, and actors

This chapter runs work concurrently with tasks, connects tasks with
channels, keeps state in actors, and handles cancellation.

## Sections

- [Tasks](/docs/book/concurrency/tasks) — spawn starts an expression as a task and returns a Task at once. (1.4 KB)
- [Channels](/docs/book/concurrency/channels) — A channel carries values between tasks in order. (1.1 KB)
- [Shared state in a cell](/docs/book/concurrency/shared_state_in_a_cell) — A Cell holds one value that can be replaced, and tasks that share the cell see each other's writes. (701 B)
- [Cancellation](/docs/book/concurrency/cancellation) — task/.cancel asks a task to stop. (468 B)
- [Actors](/docs/book/concurrency/actors) — An actor holds state and handles its messages one at a time. (1.9 KB)
- [Events](/docs/book/concurrency/events) — An event bus delivers each published event to the subscribers of its type, and of its parent types: (497 B)
