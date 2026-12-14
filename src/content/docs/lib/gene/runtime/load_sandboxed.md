# $runtime/load_sandboxed

```gene
$runtime/load_sandboxed [dir : Str entry grants shared isolation_key = nil]
```

Loads a module from a directory with access only to the effectful namespaces and shared modules you list, and returns the module.

**See also:** [book/native/running_code_you_do_not_trust](/docs/book/native/running_code_you_do_not_trust)

**Introduced in:** [`book/native/running_code_you_do_not_trust`](/docs/book/native/running_code_you_do_not_trust)

**Source:** `src/gene/lib/runtime.doc.gene:10`
