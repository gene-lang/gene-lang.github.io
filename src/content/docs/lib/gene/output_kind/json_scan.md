# gene/output_kind/json_scan

```gene
gene/output_kind/json_scan [text : Str] : JsonScan
```

Classifies a whole text as JSON and returns a JsonScan: `valid`, `partial`, `empty`, `invalid` or `blank`, with the byte range of the value. Never raises.

**Source:** `src/gene/lib/output_kind.gene:332`
