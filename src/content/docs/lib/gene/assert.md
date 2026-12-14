# $assert

```gene
$assert [condition message = nil] : Nil
```

Returns `nil` when the condition is truthy, and otherwise raises an `AssertionFault` with the message, or with `assertion failed` when there is none.

**See also:** [book/errors/panics_and_assertions](/docs/book/errors/panics_and_assertions), [book/testing/assertions](/docs/book/testing/assertions)

**Introduced in:** [`book/errors/panics_and_assertions`](/docs/book/errors/panics_and_assertions)

**Source:** `src/gene/lib/root.doc.gene:59`
