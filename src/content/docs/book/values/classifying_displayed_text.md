# Classifying displayed text

`$output_kind/detect` classifies a piece of text a program is about to show:
`json`, `gene`, `markdown`, or `text`. A viewer uses the answer to decide
whether to highlight code, render a document, or leave the text alone.
Detection reads bytes and never evaluates the text:

```gene runnable
(let found ($output_kind/detect "{\"a\": 1}"))
[found/kind found/confidence]
# ["json" "high"]
```

- `^hint` is an explicit kind from the caller, and it wins. `^path` lets a
  file extension decide, so `(detect text ^path "README.md")` is `markdown`
  with confidence `hint`.
- `^confidence` says how sure the answer is: `high`, `medium`, `low`, or
  `hint`. A `low` answer is usually shown as plain text.
- `^reason` is a short code for tests and debugging.
- `$output_kind/kind_for_path` maps a path's extension,
  `$output_kind/kind_for_fence` maps a fenced block's language, and
  `$output_kind/json_scan` says whether a whole text is JSON (`valid`,
  `partial`, `empty`, `invalid`, or `blank`).
