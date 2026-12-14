# Map.values

```gene
Map.values [] : List
```

Returns a List of the Map's values in the same order as `.keys`; the same function as `$map_values`.

Returns a List of the values of a Map, or of the property values of a node, in the same order as $map_keys. Example: ($map_values {^a 1 ^b 2}) is [1 2]; (m .values) is the same call.

**Alias of:** [`$map_values`](/docs/lib/gene/map_values)

**Source:** `src/gene/lib/root.doc.gene:328`
