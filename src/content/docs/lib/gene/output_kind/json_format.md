# gene/output_kind/json_format

```gene
gene/output_kind/json_format [text : Str] : Str
```

Re-indents a valid JSON text with two spaces per level, from the token stream, so key order and number spelling stay exactly as written. A text that is not valid JSON, or is over the 64 KB cap, comes back unchanged.

**Source:** `src/gene/lib/output_kind.gene:421`
