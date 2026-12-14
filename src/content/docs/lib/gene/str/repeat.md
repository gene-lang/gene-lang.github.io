# $str/repeat

```gene
$str/repeat [text : Str count : Int] : Str
```

Returns `text` repeated `count` times. Example: `($str/repeat "ab" 3)` is `"ababab"`. A count of 0 gives the empty string, and a negative count fails.

**Receiver form:** [`Str.repeat`](/docs/lib/gene/~str/repeat)

**See also:** [book/values/text](/docs/book/values/text)

**Source:** `src/gene/lib/str.doc.gene:81`
