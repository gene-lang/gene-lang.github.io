# $str/split

```gene
$str/split [text : Str separator : Str] : (List Str)
```

Splits `text` on every occurrence of `separator` and returns the fields as a List of Str. Adjacent separators produce empty fields, and an empty separator fails.

**Receiver form:** [`Str.split`](/docs/lib/gene/~str/split)

**See also:** [book/values/text](/docs/book/values/text)

**Introduced in:** [`book/names/the_standard_library`](/docs/book/names/the_standard_library)

**Source:** `src/gene/lib/str.doc.gene:109`
