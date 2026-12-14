# Importing

`import` names what it takes, and `^from` names the module, by a path
relative to the importing file. The `.gene` suffix is optional:

```gene
# main.gene
(import half twice:double ^from "./stats")
(import *:stats ^from "./stats")

($println (double 3) (half 8) (stats/twice 5))
```

```sh
gene run main.gene
# 6 4 10
```

- `twice:double` binds `twice` under the name `double`. The colon has no
  spaces around it.
- `*:stats` binds the whole module as the namespace `stats`.
- A module runs once, however many modules import it. `(import ^from
  "./setup")` runs a module for its effects without binding any names.

Imports through a namespace use `/`, and a group shares a prefix:

```gene
(import sample/biggest ^from "./stats")
(import stats/[mean:average sample/[max min]] ^from "./metrics")
```

The same forms import from the standard library, whose namespaces need no
`^from`:

```gene runnable
(import $str/[join trim:clean])
(import $str:strings)
[(join ["a" "b"] "-") (clean " x ") (strings/upper "y")]
# ["a-b" "x" "Y"]
```

A namespace belongs to the module that defines it, so `ns` blocks in one
module are reached from another only through an import.
