# gene/output_kind/detect

```gene
gene/output_kind/detect [text : Str ^hint : Str = "" ^path : Str = ""] : Detected
```

Classifies the text an output is about to show: an explicit `^hint` first, then a `^path` extension, then strict JSON, Gene's lexical structure, and Markdown's weighted signals. Never raises, and never reads or evaluates the text.

**Introduced in:** [`book/values/classifying_displayed_text`](/docs/book/values/classifying_displayed_text)

**Source:** `src/gene/lib/output_kind.gene:967`
