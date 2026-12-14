# $Stream

```gene
$Stream
```

A lazy sequence: `.next` pulls the next item, and `.close` releases its producer.

**See also:** [book/collections/streams](/docs/book/collections/streams)

**Source:** `src/gene/lib/root.doc.gene:379`

## Messages

- [Stream.close](/docs/lib/gene/~stream/close) — Closes a Stream and releases its producer. (133 B)
- [Stream.drop](/docs/lib/gene/~stream/drop) — Alias of `$drop`. (75 B)
- [Stream.each](/docs/lib/gene/~stream/each) — Alias of `$each`. (75 B)
- [Stream.filter](/docs/lib/gene/~stream/filter) — Alias of `$filter`: Returns a List of the items for which the function returns a truthy value. (159 B)
- [Stream.filter_map](/docs/lib/gene/~stream/filter_map) — Alias of `$filter_map`: Returns a List of the function's results on each item, dropping nil… (206 B)
- [Stream.has_next](/docs/lib/gene/~stream/has_next) — Returns whether the Stream has another item. (148 B)
- [Stream.into](/docs/lib/gene/~stream/into) — Alias of `$into`: Returns a new collection: the target, a List or a Map, with the items of a… (173 B)
- [Stream.map](/docs/lib/gene/~stream/map) — Alias of `$map`: Returns a List of the function's result on each item; on a Stream it returns a… (164 B)
- [Stream.next](/docs/lib/gene/~stream/next) — Pulls the next item from the Stream. (150 B)
- [Stream.peek](/docs/lib/gene/~stream/peek) — Returns the next item without consuming it. (132 B)
- [Stream.take](/docs/lib/gene/~stream/take) — Alias of `$take`. (75 B)
- [Stream.to_stream](/docs/lib/gene/~stream/to_stream) — Alias of `$to_stream`. (95 B)
- [Stream.try_next](/docs/lib/gene/~stream/try_next) — Pulls the next item as a TryNext result, which tells the end of the Stream apart from an item. (193 B)
