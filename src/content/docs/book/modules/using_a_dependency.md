# Using a dependency

A dependency is imported through the alias its manifest gives it, with
`^pkg`. `^from "."` names the dependency's entry module:

```gene
# hello/src/main.gene
(import greet ^from "." ^pkg "utils")

(fn main [args]
  ($println (greet (?? args/0 "world"))))
```

```sh
gene pkg resolve
gene run src/main.gene Ada
# Hello, Ada!
```

`gene pkg resolve` resolves the dependency graph and writes
`package.gene.lock`, and later runs use the locked versions. A package's
other modules are imported by their path from its library entry's directory:
`^from "./extract" ^pkg "documents"`.

> **Watch out:** `^pkg` takes the alias from your own manifest, not the
> package's name. With `^utils (dep "acme/utils" …)`, write `^pkg "utils"`.

| Command | What it does |
| --- | --- |
| `gene pkg add alias=owner/name@constraint` | adds a dependency |
| `gene pkg remove alias` | removes one |
| `gene pkg resolve` | resolves the graph and writes the lock |
| `gene pkg update` | updates unlocked choices on purpose |
| `gene pkg sync` | fetches the locked sources |
| `gene pkg tree`, `gene pkg why` | show the graph and why a package is in it |
| `gene pkg vendor` | copies the locked sources into the project |

Running a program never resolves dependencies as a side effect. It reads the
lock.

> **Why:** `$str` and the rest of `gene/…` are always the runtime's own
> library. A package is never a global name: code reaches it only through an
> alias its own manifest declares. Adding a dependency to one package cannot
> change what a name means in another.
