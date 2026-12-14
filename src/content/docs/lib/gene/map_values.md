# $map_values

```gene
$map_values [map] : List
```

Returns a List of the values of a Map, or of the property values of a node, in the same order as `$map_keys`. Example: `($map_values {^a 1 ^b 2})` is `[1 2]`; `(m .values)` is the same call.

**Receiver form:** [`Map.map_values`](/docs/lib/gene/~map/map_values), [`Map.values`](/docs/lib/gene/~map/values), [`Node.map_values`](/docs/lib/gene/~node/map_values)

**See also:** [book/collections/maps](/docs/book/collections/maps)

**Source:** `src/gene/lib/root.doc.gene:192`
