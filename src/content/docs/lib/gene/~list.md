# $List

```gene
$List
```

An ordered, indexed collection; `[…]` makes a mutable List and `#[…]` an immutable one.

**See also:** [book/overview/a_first_program](/docs/book/overview/a_first_program), [book/tools/inspecting_code](/docs/book/tools/inspecting_code)

**Introduced in:** [`book/tools/inspecting_code`](/docs/book/tools/inspecting_code)

**Source:** `src/gene/lib/root.doc.gene:269`

## Messages

- [List.assoc](/docs/lib/gene/~list/assoc) — Returns a copy of the List with the item at an index replaced. (167 B)
- [List.contains?](/docs/lib/gene/~list/contains~3f) — Alias of `$contains?`. (91 B)
- [List.drop](/docs/lib/gene/~list/drop) — Alias of `$drop`. (71 B)
- [List.each](/docs/lib/gene/~list/each) — Alias of `$each`. (71 B)
- [List.empty?](/docs/lib/gene/~list/empty~3f) — Alias of `$empty?`. (79 B)
- [List.filter](/docs/lib/gene/~list/filter) — Alias of `$filter`: Returns a List of the items for which the function returns a truthy value. (155 B)
- [List.filter_map](/docs/lib/gene/~list/filter_map) — Alias of `$filter_map`: Returns a List of the function's results on each item, dropping nil… (202 B)
- [List.first](/docs/lib/gene/~list/first) — Alias of `$first`: Returns the first item of a List, or nil when it is empty. (135 B)
- [List.get](/docs/lib/gene/~list/get) — Returns the item at an index, or nil when the index is out of range. (158 B)
- [List.into](/docs/lib/gene/~list/into) — Alias of `$into`: Returns a new collection: the target, a List or a Map, with the items of a… (169 B)
- [List.join](/docs/lib/gene/~list/join) — Alias of `$str/join`: Joins the strings in items, placing separator between neighbours. (244 B)
- [List.last](/docs/lib/gene/~list/last) — Alias of `$last`. (71 B)
- [List.map](/docs/lib/gene/~list/map) — Alias of `$map`: Returns a List of the function's result on each item; on a Stream it returns a… (160 B)
- [List.push](/docs/lib/gene/~list/push) — Appends an item to a mutable List and returns the item. (144 B)
- [List.reverse](/docs/lib/gene/~list/reverse) — Alias of `$reverse`. (83 B)
- [List.set](/docs/lib/gene/~list/set) — Replaces the item at an index in a mutable List and returns the new item. (167 B)
- [List.size](/docs/lib/gene/~list/size) — Alias of `$size`: Returns the number of items in a List or a Set; a Map uses $map_size, and a… (171 B)
- [List.take](/docs/lib/gene/~list/take) — Alias of `$take`. (71 B)
- [List.to_stream](/docs/lib/gene/~list/to_stream) — Alias of `$to_stream`. (91 B)
