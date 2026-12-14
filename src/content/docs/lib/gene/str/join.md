# $str/join

```gene
$str/join [items : (List Str) separator : Str = ""] : Str
```

Joins the strings in `items`, placing `separator` between neighbours. With one argument the separator is the empty string, and an empty List joins to the empty string.

**Receiver form:** [`List.join`](/docs/lib/gene/~list/join)

**See also:** [book/collections/lists](/docs/book/collections/lists)

**Introduced in:** [`book/names/the_standard_library`](/docs/book/names/the_standard_library)

**Source:** `src/gene/lib/str.doc.gene:53`
