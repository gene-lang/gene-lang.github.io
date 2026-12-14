# str — String operations: searching, comparing, splitting and joining, replacing, trimming, padding, case conversion, character and byte slices, radix formatting, and UTF-8 buffer conversion.

String operations: searching, comparing, splitting and joining, replacing, trimming, padding, case conversion, character and byte slices, radix formatting, and UTF-8 buffer conversion.

Built in as `$str/…`.

## Functions

- [$str/byte_size](/docs/lib/gene/str/byte_size) — Returns the number of UTF-8 bytes in text, not the number of characters. (338 B)
- [$str/contains?](/docs/lib/gene/str/contains~3f) — Reports whether text contains needle as a substring, comparing bytes. (397 B)
- [$str/empty?](/docs/lib/gene/str/empty~3f) — Reports whether text has no bytes. (294 B)
- [$str/ends_with?](/docs/lib/gene/str/ends_with~3f) — Reports whether text ends with suffix, comparing bytes. (388 B)
- [$str/from_int](/docs/lib/gene/str/from_int) — Returns the digits of n in base ^radix (2..36, default 10), with lowercase letters for digits… (429 B)
- [$str/from_utf8](/docs/lib/gene/str/from_utf8) — Returns a Str whose bytes are copied from bytes. (275 B)
- [$str/index_of](/docs/lib/gene/str/index_of) — Returns the character (code point) index of the first occurrence of needle in text, or nil when… (472 B)
- [$str/join](/docs/lib/gene/str/join) — Joins the strings in items, placing separator between neighbours. (523 B)
- [$str/lower](/docs/lib/gene/str/lower) — Returns text with its ASCII letters in lower case. (313 B)
- [$str/pad_end](/docs/lib/gene/str/pad_end) — Returns text followed by copies of fill until it is width characters long. (502 B)
- [$str/pad_start](/docs/lib/gene/str/pad_start) — Returns text preceded by copies of fill until it is width characters long. (528 B)
- [$str/repeat](/docs/lib/gene/str/repeat) — Returns text repeated count times. (382 B)
- [$str/replace](/docs/lib/gene/str/replace) — Returns text with every occurrence of old replaced by new, matching old literally (not as a… (450 B)
- [$str/slice](/docs/lib/gene/str/slice) — Returns the characters (code points) of text from index start up to, but not including, index end. (642 B)
- [$str/slice_bytes](/docs/lib/gene/str/slice_bytes) — Returns at most max_bytes bytes of text starting at byte offset start, backing up to a UTF-8… (557 B)
- [$str/split](/docs/lib/gene/str/split) — Splits text on every occurrence of separator and returns the fields as a List of Str. (502 B)
- [$str/starts_with?](/docs/lib/gene/str/starts_with~3f) — Reports whether text starts with prefix, comparing bytes. (401 B)
- [$str/to_utf8](/docs/lib/gene/str/to_utf8) — Returns a Buffer U8 holding the UTF-8 bytes of text, one byte per U8 item. (281 B)
- [$str/trim](/docs/lib/gene/str/trim) — Returns text without leading and trailing whitespace, including Unicode whitespace. (440 B)
- [$str/upper](/docs/lib/gene/str/upper) — Returns text with its ASCII letters in upper case. (415 B)
