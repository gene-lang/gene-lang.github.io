# Map.keys

```gene
Map.keys [] : List
```

Returns a List of the Map's keys in iteration order, property keys as Str; the same function as `$map_keys`.

Returns a List of the keys of a Map, or of the property names of a node, in iteration order. Example: ($map_keys {^a 1 ^b 2}) is ["a" "b"]. A property key is returned as a Str, the form .get accepts; (m .keys) is the same call.

**Alias of:** [`$map_keys`](/docs/lib/gene/map_keys)

**Source:** `src/gene/lib/root.doc.gene:318`
