# $Map

```gene
$Map
```

A collection of entries from keys to values; `{…}` makes a mutable Map and `#{…}` an immutable one.

**See also:** [book/collections/maps](/docs/book/collections/maps)

**Source:** `src/gene/lib/root.doc.gene:294`

## Messages

- [Map.assoc](/docs/lib/gene/~map/assoc) — Returns a copy of the Map with a key set to a value.
- [Map.delete](/docs/lib/gene/~map/delete) — Removes a key from a mutable Map and returns its value.
- [Map.dissoc](/docs/lib/gene/~map/dissoc) — Returns a copy of the Map without a key.
- [Map.empty?](/docs/lib/gene/~map/empty~3f) — Alias of `$map_empty?`.
- [Map.get](/docs/lib/gene/~map/get) — Returns the value at a key, or nil when the key is absent.
- [Map.has_key?](/docs/lib/gene/~map/has_key~3f) — Alias of `$has_key?`: Returns whether a Map has a key, or a node a property, without raising…
- [Map.keys](/docs/lib/gene/~map/keys) — Returns a List of the Map's keys in iteration order, property keys as Str; the same function as…
- [Map.map_each](/docs/lib/gene/~map/map_each) — Alias of `$map_each`.
- [Map.map_empty?](/docs/lib/gene/~map/map_empty~3f) — Alias of `$map_empty?`.
- [Map.map_filter](/docs/lib/gene/~map/map_filter) — Alias of `$map_filter`: Returns a new Map with the entries whose value the function accepts.
- [Map.map_filter_map](/docs/lib/gene/~map/map_filter_map) — Alias of `$map_filter_map`.
- [Map.map_keys](/docs/lib/gene/~map/map_keys) — Alias of `$map_keys`: Returns a List of the keys of a Map, or of the property names of a node…
- [Map.map_map](/docs/lib/gene/~map/map_map) — Alias of `$map_map`: Returns a new Map with the function applied to each value.
- [Map.map_size](/docs/lib/gene/~map/map_size) — Alias of `$map_size`: Returns the number of entries in a Map, or of properties on a node.
- [Map.map_values](/docs/lib/gene/~map/map_values) — Alias of `$map_values`: Returns a List of the values of a Map, or of the property values of a…
- [Map.put](/docs/lib/gene/~map/put) — Sets a key in a mutable Map and returns the value.
- [Map.size](/docs/lib/gene/~map/size) — Alias of `$map_size`: Returns the number of entries in a Map, or of properties on a node.
- [Map.to_pairs_stream](/docs/lib/gene/~map/to_pairs_stream) — Alias of `$to_pairs_stream`.
- [Map.values](/docs/lib/gene/~map/values) — Returns a List of the Map's values in the same order as .keys; the same function as $map_values.
