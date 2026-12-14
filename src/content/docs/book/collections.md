# Collections and streams

This chapter covers Lists, Maps, Sets, and nodes, the two families of
operations that read them, and the pipelines and Streams that transform
them.

## Sections

- [Lists](/docs/book/collections/lists) — A List holds values by position.
- [Maps](/docs/book/collections/maps) — A property map, {^name "Ada"}, has symbols for keys.
- [Two families of operations](/docs/book/collections/two_families_of_operations) — Collection functions come in two families, and the name says which view of the value they read:
- [Transforming lists](/docs/book/collections/transforming_lists) — $map keeps one result per item, and $filter keeps the items its function accepts.
- [Iterating maps](/docs/book/collections/iterating_maps) — map_for binds each key and value in turn.
- [Sets](/docs/book/collections/sets) — (Set …) makes a Set, which ignores repeated values:
- [Nodes as data](/docs/book/collections/nodes_as_data) — A node has a head, properties, and body items.
- [Pipelines](/docs/book/collections/pipelines) — -> passes a value into the first argument of the next call, and _ puts it in another position.
- [Streams](/docs/book/collections/streams) — A Stream produces items one at a time, when they are pulled.
- [Generators](/docs/book/collections/generators) — A function marked ^^generator returns a Stream.
- [Chaining sends](/docs/book/collections/chaining_sends) — A ; between send stages passes each stage's result to the next stage, starting with the value…
- [Immutable values](/docs/book/collections/immutable_values) — #[…] and #{…} are immutable literals.
- [Ordering](/docs/book/collections/ordering) — $order/sort sorts a List, $order/sort_by sorts by a key, and $order/compare gives -1, 0, or 1:
