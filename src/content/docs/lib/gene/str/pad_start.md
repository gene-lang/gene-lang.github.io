# $str/pad_start

```gene
$str/pad_start [text : Str width : Int fill : Str = " "] : Str
```

Returns `text` preceded by copies of `fill` until it is `width` characters long. Example: `($str/pad_start "f" 2 "0")` is `"0f"`. `fill` defaults to a space and must be one character; text already `width` characters or longer is returned unchanged, and a negative width fails.

**Receiver form:** [`Str.pad_start`](/docs/lib/gene/~str/pad_start)

**See also:** `gene/str/pad_end`, `gene/str/from_int`

**Source:** `src/gene/lib/str.doc.gene:74`
