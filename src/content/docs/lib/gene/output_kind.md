# output_kind — Classifies displayed text as JSON, Gene source, Markdown, or plain text.

Classifies displayed text as JSON, Gene source, Markdown, or plain text.

Built in as `$output_kind/…`.

## Types

- [gene/output_kind/Detected](/docs/lib/gene/output_kind/~detected) — What detect answered: ^kind is json, gene, markdown or text, ^confidence is hint, high, medium… (295 B)
- [gene/output_kind/GeneScan](/docs/lib/gene/output_kind/~gene~scan) — The Gene tokenizer's structural summary: its tokens, bracket balance, form and ^prop counts, the… (275 B)
- [gene/output_kind/JsonScan](/docs/lib/gene/output_kind/~json~scan) — The JSON scanner's answer: ^status is valid, partial, empty, invalid or blank, and ^start/^end… (259 B)

## Functions

- [gene/output_kind/code_kind](/docs/lib/gene/output_kind/code_kind) — Classifies a code body with no language label: json or gene, and an empty Str when neither is… (278 B)
- [gene/output_kind/detect](/docs/lib/gene/output_kind/detect) — Classifies the text an output is about to show: an explicit ^hint first, then a ^path extension… (516 B)
- [gene/output_kind/gene_lex](/docs/lib/gene/output_kind/gene_lex) — Tokenizes a text and reports its structure as a GeneScan. (369 B)
- [gene/output_kind/gene_tokens](/docs/lib/gene/output_kind/gene_tokens) — Returns the {^kind ^text} token stream a highlighter renders; the tokens concatenate back to the… (320 B)
- [gene/output_kind/json_format](/docs/lib/gene/output_kind/json_format) — Re-indents a valid JSON text with two spaces per level, from the token stream, so key order and… (357 B)
- [gene/output_kind/json_lines_scan](/docs/lib/gene/output_kind/json_lines_scan) — True when text is JSON Lines: at least two non-empty lines, each one a valid JSON object or array. (302 B)
- [gene/output_kind/json_scan](/docs/lib/gene/output_kind/json_scan) — Classifies a whole text as JSON and returns a JsonScan: valid, partial, empty, invalid or blank… (297 B)
- [gene/output_kind/json_tokens](/docs/lib/gene/output_kind/json_tokens) — Returns the {^kind ^text} token stream a JSON renderer uses: property for an object key, string… (338 B)
- [gene/output_kind/kind_for_fence](/docs/lib/gene/output_kind/kind_for_fence) — Maps a fenced block's language to a kind, or returns an empty Str for a language it does not know. (396 B)
- [gene/output_kind/kind_for_path](/docs/lib/gene/output_kind/kind_for_path) — Maps a path's extension to a kind: .json and .jsonc are json, .gene is gene, .md and .markdown… (299 B)
