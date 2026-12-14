# Modules

Each source file is a module, and its top-level definitions are what other
modules can import. `(mod name @doc "…")` at the top names the module and
documents it:

```gene
# stats.gene
(mod stats @doc "Small statistics helpers.")

(fn twice [n] (* n 2))
(fn half [n] (/ n 2))
(fn ^^private scale [n] (* n 10))
```

`^^private` keeps a definition inside its module. Importing it fails with
`module/namespace has no export: scale`. `gene doc stats.gene` prints a
module's doc and declarations.
