# Shared state in a cell

A `Cell` holds one value that can be replaced, and tasks that share the cell
see each other's writes. `$cell` makes one, `.get` reads it, and `.set`
replaces the value:

```gene runnable
(let hits ($cell 0))
(scope
  (spawn (hits .set (+ hits/.get 1)))
  (spawn (hits .set (+ hits/.get 1))))
hits/.get
# 2
```

Code between two waits runs without interruption on its lane, so the read
and the write above cannot interleave. A sequence that calls a Gene function
or loops between its read and its write has no such guarantee. Guard it with
a gate: `(let gate ($sync/gate))` makes one, and `(gate (fn [] …))` runs the
function while no other caller of that gate is inside it.
