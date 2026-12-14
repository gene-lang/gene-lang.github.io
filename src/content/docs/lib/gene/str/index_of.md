# $str/index_of

```gene
$str/index_of [text : Str needle : Str] : Int?
```

Returns the character (code point) index of the first occurrence of `needle` in `text`, or `nil` when it does not occur. Example: `($str/index_of "héllo" "l")` is `2`. The index counts characters, as `$str/slice` does, not bytes; the empty string is found at 0.

**Receiver form:** [`Str.index_of`](/docs/lib/gene/~str/index_of)

**See also:** `gene/str/slice`

**Source:** `src/gene/lib/str.doc.gene:46`
