# Names, bindings, and paths

This chapter binds values to names, follows Gene's naming rules, reaches the
standard library, and reads through data with paths.

## Sections

- [Bindings](/docs/book/names/bindings) — let binds a name once.
- [Naming](/docs/book/names/naming) — - snake_case is used for every name a program writes: functions, bindings, fields, and…
- [The standard library](/docs/book/names/the_standard_library) — The standard library lives in the global namespace gene, and $x is short for gene/x.
- [Paths](/docs/book/names/paths) — A path reads through data with /:
- [Missing and wrong reads](/docs/book/names/missing_and_wrong_reads) — A path step that finds nothing reads nil: a missing key, a position past the end, an optional…
- [Paths as values](/docs/book/names/paths_as_values) — A path with a leading slash is a Path value.
- [Namespaces](/docs/book/names/namespaces) — ns groups definitions inside a module, and a path reaches them:
