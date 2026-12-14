# gene/output_kind/gene_lex

```gene
gene/output_kind/gene_lex [text : Str ^tokens : Bool = true] : GeneScan
```

Tokenizes a text and reports its structure as a GeneScan. `^tokens false` skips the token objects a detector does not need; a prefix over 64 KB or 4096 tokens stops early and reports `capped`. Never raises.

**Source:** `src/gene/lib/output_kind.gene:764`
