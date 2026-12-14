# Str.slice_bytes

```gene
Str.slice_bytes
```

Returns at most max_bytes bytes of text starting at byte offset start, backing up to a UTF-8 character boundary rather than splitting a character. start and max_bytes must be non-negative, and start must be a boundary no greater than the string's byte size; other values fail.

**Alias of:** [`$str/slice_bytes`](/docs/lib/gene/str/slice_bytes)
