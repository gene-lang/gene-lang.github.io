# $str/from_utf8

```gene
$str/from_utf8 [bytes : (Buffer U8)] : Str
```

Returns a Str whose bytes are copied from `bytes`. The copy does not validate UTF-8, so malformed input is preserved as-is.

**See also:** `gene/str/to_utf8`

**Source:** `src/gene/lib/str.doc.gene:39`
