# Iterating maps

`map_for` binds each key and value in turn. The map-family transforms take a
function of the value:

```gene runnable
(let scores {^Ada 7 ^Grace 9})
(var lines [])
(map_for [name score] in scores
  (lines .push $"${name}: ${score}"))
[lines
 ($map_map scores (fn [score] (* score 10)))
 ($map_filter scores (fn [score] (> score 8)))
 ($into ($to_pairs_stream scores) [])]
# [["Ada: 7" "Grace: 9"] {^Ada 70 ^Grace 90} {^Grace 9} [[Ada 7] [Grace 9]]]
```

Like `for`, `map_for` is a statement whose value is `nil`, so collect results
in a binding. `$to_pairs_stream` gives the `[key value]` pairs when a
function needs both.
