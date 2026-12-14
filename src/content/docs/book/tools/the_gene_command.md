# The gene command

| Command | What it does |
| --- | --- |
| `gene run file.gene [args…]` | runs a file, then its `main` ([Getting started](/docs/book/getting_started)) |
| `gene eval [source]` | evaluates source and prints the last value |
| `gene pipe [options] [expr]` | transforms records from standard input |
| `gene repl` | evaluates input in a session that keeps its bindings |
| `gene test [paths…] [--name text]` | runs `*_spec.gene` examples ([Testing](/docs/book/testing)) |
| `gene pkg …` | manages dependencies and the lock ([Modules and packages](/docs/book/modules)) |
| `gene build`, `gene install` | build and install package targets ([Native code, builds, and deployment](/docs/book/native)) |
| `gene build --target web` | compiles a web-profile module to JavaScript ([Gene on the web](/docs/book/web)) |
| `gene doc file.gene` | prints a module's doc, imports, and declarations |
| `gene doc build [dir] [--out dir]` | builds the documentation corpus under `build/docs/`, or under `dir` |
| `gene doc index` | prints the corpus index (`llms.txt`) |
| `gene doc show <id or name>` | prints one page; `$str/join` and `lib/gene/str/join` both work |
| `gene doc ls [id]` | lists a page's children with their sizes |
| `gene doc search <text>` | full-text search over the pages |
| `gene doc skill` | regenerates `tools/gene-lang-skill/SKILL.md` from `book/overview` |
| `gene fmt file.gene` | prints the canonical layout to stdout; also a parse check |
| `gene parse file.gene` | prints the forms the reader produces |
| `gene compile file.gene` | prints the compiled bytecode |
| `gene lsp` | runs the language server over standard input and output |
| `gene view file.gene` | opens a structural viewer for source or serialized data |

`gene --help` lists every command and option, and `gene --version` reports
the build: release or debug, platform, and runtime checks.

`gene eval`, `gene parse`, `gene fmt`, and `gene compile` accept source from
stdin when input is redirected and no source or file argument is given. Use
`-` to select stdin explicitly. Piped source passed to `eval` or `compile` can
import relative to the current directory.

In a terminal, the REPL shows completion candidates as you type. The menu
includes forms such as `import` and `fn` as well as session names and members
such as `person/name` or `$str/upper`. Tab completes a common prefix or selects
a candidate. With a selection active, use Up and Down to move and Enter to
insert it. Esc dismisses the menu. Up and Down also recall earlier submissions
and Ctrl-R to search them. Ctrl-E opens the draft in `$VISUAL` or `$EDITOR`
and returns it to the prompt for review. Enter evaluates a complete draft or
opens a continuation line when the reader needs more input. History keeps
each submission together, including multiline ones, for the current session.
