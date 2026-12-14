# Module and package bindings

Inside a file, `this_mod` is the module's `mod` node and `this_pkg` is the
package map (name, version, root, dependencies, and manifest path). They are
not available in `gene eval`, which has no module context; run a file when
the code needs them.
