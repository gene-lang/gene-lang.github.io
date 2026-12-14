# Collections and streams

This chapter covers Lists, Maps, Sets, and nodes, the two families of
operations that read them, and the pipelines and Streams that transform
them.

## Sections

- [Lists](/docs/book/collections/lists) — A List holds values by position. (1.1 KB)
- [Maps](/docs/book/collections/maps) — A property map, {^name "Ada"}, has symbols for keys. (837 B)
- [Two families of operations](/docs/book/collections/two_families_of_operations) — Collection functions come in two families, and the name says which view of the value they read: (886 B)
- [Transforming lists](/docs/book/collections/transforming_lists) — $map keeps one result per item, and $filter keeps the items its function accepts. (678 B)
- [Iterating maps](/docs/book/collections/iterating_maps) — map_for binds each key and value in turn. (640 B)
- [Sets](/docs/book/collections/sets) — (Set …) makes a Set, which ignores repeated values: (171 B)
- [Nodes as data](/docs/book/collections/nodes_as_data) — A node has a head, properties, and body items. (639 B)
- [Pipelines](/docs/book/collections/pipelines) — -> passes a value into the first argument of the next call, and _ puts it in another position. (1.3 KB)
- [Streams](/docs/book/collections/streams) — A Stream produces items one at a time, when they are pulled. (413 B)
- [Generators](/docs/book/collections/generators) — A function marked ^^generator returns a Stream. (426 B)
- [Chaining sends](/docs/book/collections/chaining_sends) — A ; between send stages passes each stage's result to the next stage, starting with the value… (500 B)
- [Immutable values](/docs/book/collections/immutable_values) — #[…] and #{…} are immutable literals. (605 B)
- [Ordering](/docs/book/collections/ordering) — $order/sort sorts a List, $order/sort_by sorts by a key, and $order/compare gives -1, 0, or 1: (254 B)
