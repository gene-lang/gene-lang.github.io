# Documentation

`gene doc build [dir]` documents one package. Without `dir` it documents the
package that holds the working directory; with `dir` it documents the package
that holds `dir`, and a directory inside a package narrows the read to that
subtree. The corpus goes to `<package>/build/docs/`, so
`gene doc build src/genex/tzdb` leaves the checkout's own corpus alone.
`--out <dir>` writes the corpus to `<dir>` instead, for a package that cannot be
written to, such as a captured copy; the package's `build/` is not touched. A
package's authored inputs are `docs/index.gene` (which chapters and namespaces
the corpus lists) and the Markdown chapters under `docs/book/`, starting with
`docs/book/overview.md`. The builder reads source without compiling it; the
generator, a Gene package under `tools/docs/`, turns the builder's data and the
book into the pages. The outputs are:

- `build/docs/md/<id>.md`, one Markdown page per chapter, section, namespace,
  and entry. An id is addressable: `$str/join` is `lib/gene/str/join`.
- `build/docs/llms.txt`, the small index agents load first.
- `build/docs/manifest.gene`, coverage, check results, and page sizes.
- `build/docs/names.gene`, the name table: every Gene spelling mapped to its id.
- `build/docs/gene-docs.sqlite`, full-text search and the name table.

`gene doc skill` writes the agent-facing skill file
`tools/gene-lang-skill/SKILL.md` from the generated `book/overview` page; edit
the book, then regenerate the skill. The doc-builder test fails when the two
drift, so the skill is never hand-edited.

`gene doc index`, `show`, `ls`, and `search` read that corpus. `--corpus <dir>`
reads another package's corpus. `$docs/index`, `$docs/show`, `$docs/ls`, and
`$docs/search` are the same lookup from Gene code; `($docs/show $str/join)`
also works by value. A doc call reads files and never runs a documented module.
The commands and `$docs` describe the corpus of the binary that is running; in
another package, pass `--corpus` (or set `GENE_DOCS_ROOT`) to read that
package's corpus.
