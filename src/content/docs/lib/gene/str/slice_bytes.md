# $str/slice_bytes

```gene
$str/slice_bytes [text : Str start : Int max_bytes : Int] : Str
```

Returns at most `max_bytes` bytes of `text` starting at byte offset `start`, backing up to a UTF-8 character boundary rather than splitting a character. `start` and `max_bytes` must be non-negative, and `start` must be a boundary no greater than the string's byte size; other values fail.

**Receiver form:** [`Str.slice_bytes`](/docs/lib/gene/~str/slice_bytes)

**See also:** [book/values/text](/docs/book/values/text)

**Source:** `src/gene/lib/str.doc.gene:102`
