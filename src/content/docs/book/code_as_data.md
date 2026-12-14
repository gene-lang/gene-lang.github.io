# Code as data

This chapter treats code as values: quoting it, building it with templates,
generating it with macros, receiving it with fexprs, and running it with
`eval`.

## Sections

- [Quoting](/docs/book/code_as_data/quoting) — Gene code is made of nodes, the same values a program uses as data. (610 B)
- [Templates](/docs/book/code_as_data/templates) — A backquote starts a template: a quoted form with holes. (745 B)
- [Macros](/docs/book/code_as_data/macros) — A macro receives its arguments as unevaluated syntax, runs ordinary Gene code at compile time… (984 B)
- [Computed paths](/docs/book/code_as_data/computed_paths) — A path expression is data as well as a read. (554 B)
- [Bindings inside an expansion](/docs/book/code_as_data/bindings_inside_an_expansion) — Bindings that an expansion makes stay inside it. (960 B)
- [Fexprs](/docs/book/code_as_data/fexprs) — A function whose name ends in ! is an fexpr. (588 B)
- [eval](/docs/book/code_as_data/eval) — eval compiles and runs a syntax value in an environment given with ^in. (539 B)
- [Which one to use](/docs/book/code_as_data/which_one_to_use) — | Tool | Receives | Runs | Use it for | | --- | --- | --- | --- | | function | evaluated values… (499 B)
