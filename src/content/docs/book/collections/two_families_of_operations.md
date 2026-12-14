# Two families of operations

Collection functions come in two families, and the name says which view of
the value they read:

- **The list family reads items:** `for`, `$size`, `$empty?`, `$map`,
  `$filter`, `$filter_map`, `$each`, `$first`, `$last`, `$contains?`,
  `$take`, `$drop`, `$reverse`, `$into`, and `.to_stream`. It works on Lists,
  Sets, Streams, Ranges, and strings.
- **The map family reads entries:** `map_for`, `$map_size`, `$map_empty?`,
  `$map_map`, `$map_filter`, `$map_filter_map`, `$map_each`,
  `$to_pairs_stream`, and `$has_key?`. It works on Maps and on a node's
  properties.

The `.size` and `.empty?` messages work on both Lists and Maps.

> **Watch out:** a list-family function given a Map names the map-family one.
> `($size {^a 1})` fails with `use $map_size for a Map's entries`, and
> `($map {^a 1} f)` fails with `use $map_map for a Map's entries`.
