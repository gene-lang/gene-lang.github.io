# $test/assert_raises

```gene
$test/assert_raises [thunk type message = nil]
```

Calls a function once and returns the error it raises when that error is of the given type; it fails when nothing is raised, and lets an error of another type through.

**See also:** [book/testing/assertions](/docs/book/testing/assertions), [book/testing/writing_examples](/docs/book/testing/writing_examples)

**Introduced in:** [`book/testing/assertions`](/docs/book/testing/assertions)

**Source:** `src/gene/lib/test.doc.gene:10`
