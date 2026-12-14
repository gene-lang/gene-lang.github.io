# Namespaces

`ns` groups definitions inside a module, and a path reaches them:

```gene runnable
(ns helpers
  (fn twice [n] (* n 2)))
(helpers/twice 3)
# 6
```

A namespace belongs to its module. Another module reaches it through an
import ([Modules and packages](/docs/book/modules)).
