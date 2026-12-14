# $runtime/bind_call

```gene
$runtime/bind_call [callable args : List ^policy = nil ^named = nil]
```

Returns a function that calls a callable with a List of arguments, bounded by a `^policy` of memory and time limits that raise `LimitExceeded` in the caller.

**See also:** [book/native/running_code_you_do_not_trust](/docs/book/native/running_code_you_do_not_trust)

**Introduced in:** [`book/native/running_code_you_do_not_trust`](/docs/book/native/running_code_you_do_not_trust)

**Source:** `src/gene/lib/runtime.doc.gene:3`
