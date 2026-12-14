# $io/IoResource

```gene
$io/IoResource
```

The protocol of resources that close: `close` closes one, and `wait_closed` waits until its work is released.

**Source:** `src/gene/lib/io.doc.gene:3`

## Messages

- [$io/IoResource:close](/docs/lib/gene/io/~io~resource~3aclose) — Closes the resource. (123 B)
- [$io/IoResource:wait_closed](/docs/lib/gene/io/~io~resource~3await_closed) — Returns a Task that completes once a closed resource has finished any operation in flight and… (226 B)
