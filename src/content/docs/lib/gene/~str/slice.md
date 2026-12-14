# Str.slice

```gene
Str.slice
```

Returns the characters (code points) of text from index start up to, but not including, index end. Example: ($str/slice "héllo" 1 3) is "él". An index past the last character is clamped to the length, so a start past it gives the empty string; a negative index, or a start greater than end, fails. $str/index_of returns indexes in the same units; $str/slice_bytes is the byte-based form.

**Alias of:** [`$str/slice`](/docs/lib/gene/str/slice)
