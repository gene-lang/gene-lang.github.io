# $Str

```gene
$Str
```

UTF-8 text; `$str` holds its operations.

**See also:** [book/overview/a_first_program](/docs/book/overview/a_first_program), [book/overview/types_and_messages](/docs/book/overview/types_and_messages)

**Introduced in:** [`book/names/missing_and_wrong_reads`](/docs/book/names/missing_and_wrong_reads)

## Messages

- [Str.byte_size](/docs/lib/gene/~str/byte_size) — Alias of `$str/byte_size`: Returns the number of UTF-8 bytes in text, not the number of characters. (204 B)
- [Str.contains?](/docs/lib/gene/~str/contains~3f) — Alias of `$str/contains?`: Reports whether text contains needle as a substring, comparing bytes. (246 B)
- [Str.empty?](/docs/lib/gene/~str/empty~3f) — Alias of `$str/empty?`: Reports whether text has no bytes. (158 B)
- [Str.ends_with?](/docs/lib/gene/~str/ends_with~3f) — Alias of `$str/ends_with?`: Reports whether text ends with suffix, comparing bytes. (237 B)
- [Str.index_of](/docs/lib/gene/~str/index_of) — Alias of `$str/index_of`: Returns the character (code point) index of the first occurrence of… (345 B)
- [Str.lower](/docs/lib/gene/~str/lower) — Alias of `$str/lower`: Returns text with its ASCII letters in lower case. (178 B)
- [Str.pad_end](/docs/lib/gene/~str/pad_end) — Alias of `$str/pad_end`: Returns text followed by copies of fill until it is width characters long. (354 B)
- [Str.pad_start](/docs/lib/gene/~str/pad_start) — Alias of `$str/pad_start`: Returns text preceded by copies of fill until it is width characters… (361 B)
- [Str.repeat](/docs/lib/gene/~str/repeat) — Alias of `$str/repeat`: Returns text repeated count times. (229 B)
- [Str.replace](/docs/lib/gene/~str/replace) — Alias of `$str/replace`: Returns text with every occurrence of old replaced by new, matching old… (283 B)
- [Str.slice](/docs/lib/gene/~str/slice) — Alias of `$str/slice`: Returns the characters (code points) of text from index start up to, but… (472 B)
- [Str.slice_bytes](/docs/lib/gene/~str/slice_bytes) — Alias of `$str/slice_bytes`: Returns at most max_bytes bytes of text starting at byte offset… (383 B)
- [Str.split](/docs/lib/gene/~str/split) — Alias of `$str/split`: Splits text on every occurrence of separator and returns the fields as a… (240 B)
- [Str.starts_with?](/docs/lib/gene/~str/starts_with~3f) — Alias of `$str/starts_with?`: Reports whether text starts with prefix, comparing bytes. (249 B)
- [Str.to_utf8](/docs/lib/gene/~str/to_utf8) — Alias of `$str/to_utf8`: Returns a Buffer U8 holding the UTF-8 bytes of text, one byte per U8 item. (165 B)
- [Str.trim](/docs/lib/gene/~str/trim) — Alias of `$str/trim`: Returns text without leading and trailing whitespace, including Unicode… (221 B)
- [Str.upper](/docs/lib/gene/~str/upper) — Alias of `$str/upper`: Returns text with its ASCII letters in upper case. (178 B)
