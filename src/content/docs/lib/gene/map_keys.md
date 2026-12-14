# $map_keys

```gene
$map_keys [map] : List
```

Returns a List of the keys of a Map, or of the property names of a node, in iteration order. Example: `($map_keys {^a 1 ^b 2})` is `["a" "b"]`. A property key is returned as a Str, the form `.get` accepts; `(m .keys)` is the same call.

**Receiver form:** [`Map.keys`](/docs/lib/gene/~map/keys), [`Map.map_keys`](/docs/lib/gene/~map/map_keys), [`Node.map_keys`](/docs/lib/gene/~node/map_keys)

**See also:** [book/collections/maps](/docs/book/collections/maps)

**Source:** `src/gene/lib/root.doc.gene:129`
