# docs — Read the generated documentation corpus: the index, a page, a page's children, or full-text search. The corpus is build/docs/ in a checkout, or the copy installed beside the binary. These calls read files; they never load or run a documented module.

Read the generated documentation corpus: the index, a page, a page's children, or full-text search. The corpus is build/docs/ in a checkout, or the copy installed beside the binary. These calls read files; they never load or run a documented module.

Built in as `$docs/…`.

## Functions

- [$docs/index](/docs/lib/gene/docs/index) — The corpus index (llms.txt): the recipe, the book and its chapters, and the reference groups. (242 B)
- [$docs/ls](/docs/lib/gene/docs/ls) — The children of a page: a chapter's sections, a namespace's entries. (238 B)
- [$docs/search](/docs/lib/gene/docs/search) — Full-text search over the generated pages. (222 B)
- [$docs/show](/docs/lib/gene/docs/show) — The page an id or a name addresses. (261 B)
