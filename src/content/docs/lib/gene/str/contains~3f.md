# $str/contains?

```gene
$str/contains? [text : Str needle : Str] : Bool
```

Reports whether `text` contains `needle` as a substring, comparing bytes. The comparison is case-sensitive, and every string contains the empty string.

**Receiver form:** [`Str.contains?`](/docs/lib/gene/~str/contains~3f)

**See also:** [book/values/text](/docs/book/values/text)

**Source:** `src/gene/lib/str.doc.gene:11`
