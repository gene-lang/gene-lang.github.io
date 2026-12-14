# $List

```gene
$List
```

An ordered, indexed collection; `[…]` makes a mutable List and `#[…]` an immutable one.

**See also:** [book/overview/a_first_program](/docs/book/overview/a_first_program), [book/tools/inspecting_code](/docs/book/tools/inspecting_code)

**Introduced in:** [`book/tools/inspecting_code`](/docs/book/tools/inspecting_code)

**Source:** `src/gene/lib/root.doc.gene:269`

## Messages

- [List.assoc](/docs/lib/gene/~list/assoc) — Returns a copy of the List with the item at an index replaced.
- [List.contains?](/docs/lib/gene/~list/contains~3f) — Alias of `$contains?`.
- [List.drop](/docs/lib/gene/~list/drop) — Alias of `$drop`.
- [List.each](/docs/lib/gene/~list/each) — Alias of `$each`.
- [List.empty?](/docs/lib/gene/~list/empty~3f) — Alias of `$empty?`.
- [List.filter](/docs/lib/gene/~list/filter) — Alias of `$filter`: Returns a List of the items for which the function returns a truthy value.
- [List.filter_map](/docs/lib/gene/~list/filter_map) — Alias of `$filter_map`: Returns a List of the function's results on each item, dropping nil…
- [List.first](/docs/lib/gene/~list/first) — Alias of `$first`: Returns the first item of a List, or nil when it is empty.
- [List.get](/docs/lib/gene/~list/get) — Returns the item at an index, or nil when the index is out of range.
- [List.into](/docs/lib/gene/~list/into) — Alias of `$into`: Returns a new collection: the target, a List or a Map, with the items of a…
- [List.join](/docs/lib/gene/~list/join) — Alias of `$str/join`: Joins the strings in items, placing separator between neighbours.
- [List.last](/docs/lib/gene/~list/last) — Alias of `$last`.
- [List.map](/docs/lib/gene/~list/map) — Alias of `$map`: Returns a List of the function's result on each item; on a Stream it returns a…
- [List.push](/docs/lib/gene/~list/push) — Appends an item to a mutable List and returns the item.
- [List.reverse](/docs/lib/gene/~list/reverse) — Alias of `$reverse`.
- [List.set](/docs/lib/gene/~list/set) — Replaces the item at an index in a mutable List and returns the new item.
- [List.size](/docs/lib/gene/~list/size) — Alias of `$size`: Returns the number of items in a List or a Set; a Map uses $map_size, and a…
- [List.take](/docs/lib/gene/~list/take) — Alias of `$take`.
- [List.to_stream](/docs/lib/gene/~list/to_stream) — Alias of `$to_stream`.
