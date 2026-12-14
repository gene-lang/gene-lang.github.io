# $str/replace

```gene
$str/replace [text : Str old : Str new : Str] : Str
```

Returns `text` with every occurrence of `old` replaced by `new`, matching `old` literally (not as a pattern) from left to right. Example: `($str/replace "a.b.c" "." "-")` is `"a-b-c"`. An empty `old` fails.

**Receiver form:** [`Str.replace`](/docs/lib/gene/~str/replace)

**See also:** [book/values/text](/docs/book/values/text)

**Source:** `src/gene/lib/str.doc.gene:88`
