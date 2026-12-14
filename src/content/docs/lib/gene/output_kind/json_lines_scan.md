# gene/output_kind/json_lines_scan

```gene
gene/output_kind/json_lines_scan [text : Str] : Bool
```

True when `text` is JSON Lines: at least two non-empty lines, each one a valid JSON object or array. A text over the 256 KB cap is false. Never raises.

**Source:** `src/gene/lib/output_kind.gene:337`
