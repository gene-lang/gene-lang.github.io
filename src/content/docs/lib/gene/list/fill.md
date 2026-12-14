# $list/fill

```gene
$list/fill [length : Int value = nil] : List
```

Returns a new mutable List of the given length, filled with value. The default is nil. A mutable value is shared by every slot. A negative length or one too large to represent raises TypeFault.

**See also:** [book/collections/lists](/docs/book/collections/lists)

**Introduced in:** [`book/collections/lists`](/docs/book/collections/lists)

**Source:** `src/gene/lib/list.doc.gene:3`
