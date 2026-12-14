# gene/output_kind/kind_for_fence

```gene
gene/output_kind/kind_for_fence [language : Str] : Str
```

Maps a fenced block's language to a kind, or returns an empty Str for a language it does not know. It does not classify the body: a caller reads `code_kind` only for a fence with no label at all, so a block labeled `python` stays that language.

**Source:** `src/gene/lib/output_kind.gene:944`
