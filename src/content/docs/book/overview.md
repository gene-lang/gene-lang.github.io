# Overview

Gene is a general-purpose, gradually typed language whose code and data share
one representation. This chapter tours the language in a few short programs
and explains how these docs are organized.

## Sections

- [What Gene is](/docs/book/overview/what_gene_is) — Gene is a general-purpose language implemented in Nim. (569 B)
- [A first program](/docs/book/overview/a_first_program) — This program keeps the titles of the unfinished items in a todo list: (1.1 KB)
- [Code is data](/docs/book/overview/code_is_data) — A node has a head, named properties, and positional body items. (389 B)
- [Types and messages](/docs/book/overview/types_and_messages) — A type can carry behavior. (397 B)
- [Absence](/docs/book/overview/absence) — nil is the one value that means "nothing here". (611 B)
- [Tasks](/docs/book/overview/tasks) — A scope owns the tasks spawned inside it. (356 B)
- [Macros](/docs/book/overview/macros) — A macro runs ordinary Gene code at compile time and returns the code to put in its place. (301 B)
- [How these docs work](/docs/book/overview/how_these_docs_work) — The docs have two parts. (273 B)

## How to read these docs

Load the index first; it is small.
To load a page in Gene: `($docs/show "book/<chapter>/<section>")`.
Before writing or changing Gene code, load `book/overview` once.
To learn a feature: find its chapter in the index, load the chapter page
  (its list of sections), then load only the sections you need.
To use a name you know: load its entry, `lib/gene/<name path>`
  (`$str/join` is `lib/gene/str/join`; `List.push` is `lib/gene/List/push`).
To find a library for a job: scan the index's reference groups, then load
  that namespace's page.
To read a package's docs, build its corpus with `gene doc build <package dir>`;
  its index is `<package dir>/build/docs/llms.txt`.
For an error message: `gene doc search "<message>"`.
  Watch out notes quote the messages they explain.
Load a section or an entry, not a whole chapter or namespace.
