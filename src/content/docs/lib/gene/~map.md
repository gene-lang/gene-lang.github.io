# $Map

```gene
$Map
```

A collection of entries from keys to values; `{…}` makes a mutable Map and `#{…}` an immutable one.

**See also:** [book/collections/maps](/docs/book/collections/maps)

**Source:** `src/gene/lib/root.doc.gene:294`

## Messages

- [Map.assoc](/docs/lib/gene/~map/assoc) — Returns a copy of the Map with a key set to a value. (152 B)
- [Map.delete](/docs/lib/gene/~map/delete) — Removes a key from a mutable Map and returns its value. (145 B)
- [Map.dissoc](/docs/lib/gene/~map/dissoc) — Returns a copy of the Map without a key. (136 B)
- [Map.empty?](/docs/lib/gene/~map/empty~3f) — Alias of `$map_empty?`. (85 B)
- [Map.get](/docs/lib/gene/~map/get) — Returns the value at a key, or nil when the key is absent. (144 B)
- [Map.has_key?](/docs/lib/gene/~map/has_key~3f) — Alias of `$has_key?`: Returns whether a Map has a key, or a node a property, without raising… (177 B)
- [Map.keys](/docs/lib/gene/~map/keys) — Returns a List of the Map's keys in iteration order, property keys as Str; the same function as… (472 B)
- [Map.map_each](/docs/lib/gene/~map/map_each) — Alias of `$map_each`. (85 B)
- [Map.map_empty?](/docs/lib/gene/~map/map_empty~3f) — Alias of `$map_empty?`. (93 B)
- [Map.map_filter](/docs/lib/gene/~map/map_filter) — Alias of `$map_filter`: Returns a new Map with the entries whose value the function accepts. (163 B)
- [Map.map_filter_map](/docs/lib/gene/~map/map_filter_map) — Alias of `$map_filter_map`. (109 B)
- [Map.map_keys](/docs/lib/gene/~map/map_keys) — Alias of `$map_keys`: Returns a List of the keys of a Map, or of the property names of a node… (314 B)
- [Map.map_map](/docs/lib/gene/~map/map_map) — Alias of `$map_map`: Returns a new Map with the function applied to each value. (141 B)
- [Map.map_size](/docs/lib/gene/~map/map_size) — Alias of `$map_size`: Returns the number of entries in a Map, or of properties on a node. (154 B)
- [Map.map_values](/docs/lib/gene/~map/map_values) — Alias of `$map_values`: Returns a List of the values of a Map, or of the property values of a… (277 B)
- [Map.put](/docs/lib/gene/~map/put) — Sets a key in a mutable Map and returns the value. (140 B)
- [Map.size](/docs/lib/gene/~map/size) — Alias of `$map_size`: Returns the number of entries in a Map, or of properties on a node. (146 B)
- [Map.to_pairs_stream](/docs/lib/gene/~map/to_pairs_stream) — Alias of `$to_pairs_stream`. (113 B)
- [Map.values](/docs/lib/gene/~map/values) — Returns a List of the Map's values in the same order as .keys; the same function as $map_values. (427 B)
