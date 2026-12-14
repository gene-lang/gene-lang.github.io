# $Node

```gene
$Node
```

A head with named properties and positional body items, the shape code and data share; a quoted form is a Node.

**See also:** [book/collections/nodes_as_data](/docs/book/collections/nodes_as_data), [book/overview/code_is_data](/docs/book/overview/code_is_data)

**Source:** `src/gene/lib/root.doc.gene:334`

## Messages

- [Node.assoc](/docs/lib/gene/~node/assoc) — Returns a copy of the Node with a property set to a value.
- [Node.body](/docs/lib/gene/~node/body) — Alias of `$body`.
- [Node.delete](/docs/lib/gene/~node/delete) — Removes a property from a mutable Node and returns its value.
- [Node.dissoc](/docs/lib/gene/~node/dissoc) — Returns a copy of the Node without a property.
- [Node.get](/docs/lib/gene/~node/get) — Returns the body item at an index, or nil.
- [Node.has_key?](/docs/lib/gene/~node/has_key~3f) — Alias of `$has_key?`: Returns whether a Map has a key, or a node a property, without raising…
- [Node.head](/docs/lib/gene/~node/head) — Alias of `$head`.
- [Node.map_each](/docs/lib/gene/~node/map_each) — Alias of `$map_each`.
- [Node.map_empty?](/docs/lib/gene/~node/map_empty~3f) — Alias of `$map_empty?`.
- [Node.map_filter](/docs/lib/gene/~node/map_filter) — Alias of `$map_filter`: Returns a new Map with the entries whose value the function accepts.
- [Node.map_filter_map](/docs/lib/gene/~node/map_filter_map) — Alias of `$map_filter_map`.
- [Node.map_keys](/docs/lib/gene/~node/map_keys) — Alias of `$map_keys`: Returns a List of the keys of a Map, or of the property names of a node…
- [Node.map_map](/docs/lib/gene/~node/map_map) — Alias of `$map_map`: Returns a new Map with the function applied to each value.
- [Node.map_size](/docs/lib/gene/~node/map_size) — Alias of `$map_size`: Returns the number of entries in a Map, or of properties on a node.
- [Node.map_values](/docs/lib/gene/~node/map_values) — Alias of `$map_values`: Returns a List of the values of a Map, or of the property values of a…
- [Node.meta](/docs/lib/gene/~node/meta) — Alias of `$meta`.
- [Node.props](/docs/lib/gene/~node/props) — Alias of `$props`.
- [Node.push](/docs/lib/gene/~node/push) — Appends an item to a mutable Node's body and returns the item.
- [Node.put](/docs/lib/gene/~node/put) — Sets a property on a mutable Node and returns the value.
- [Node.set](/docs/lib/gene/~node/set) — Replaces the body item at an index in a mutable Node and returns the new item.
- [Node.set_body](/docs/lib/gene/~node/set_body) — Replaces the body of a mutable Node and returns the new body.
- [Node.to_pairs_stream](/docs/lib/gene/~node/to_pairs_stream) — Alias of `$to_pairs_stream`.
