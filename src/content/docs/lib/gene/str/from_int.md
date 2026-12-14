# $str/from_int

```gene
$str/from_int [n : Int ^radix : Int = 10] : Str
```

Returns the digits of `n` in base `^radix` (2..36, default 10), with lowercase letters for digits above 9 and a leading `-` for a negative number. Example: `($str/from_int 255 ^radix 16)` is `"ff"`. A radix outside 2..36 fails; `$parse/parse_int` reads the digits back.

**See also:** `gene/parse/parse_int`

**Source:** `src/gene/lib/str.doc.gene:32`
