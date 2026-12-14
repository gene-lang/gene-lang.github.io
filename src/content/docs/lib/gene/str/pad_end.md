# $str/pad_end

```gene
$str/pad_end [text : Str width : Int fill : Str = " "] : Str
```

Returns `text` followed by copies of `fill` until it is `width` characters long. Example: `($str/pad_end "ab" 4 ".")` is `"ab.."`. `fill` defaults to a space and must be one character; text already `width` characters or longer is returned unchanged, and a negative width fails.

**Receiver form:** [`Str.pad_end`](/docs/lib/gene/~str/pad_end)

**See also:** `gene/str/pad_start`

**Source:** `src/gene/lib/str.doc.gene:67`
