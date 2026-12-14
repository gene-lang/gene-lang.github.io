# Inspecting code

`gene doc file.gene` prints a module's doc, imports, and declarations. It
reads the source the way the documentation build does, so nothing is compiled
or run: top-level forms do not execute and `main` is not called.

```sh
gene doc greet.gene
# Module: greet
# Path: /home/me/greet.gene
# Doc: Greetings.
# Declarations:
# - hello : Fn
```

An import shows the file it resolves to, or why it does not resolve. A `let`,
`var`, or `const` shows its declared type or the type of its literal value;
when only running the form would tell, it shows `var`.

`gene fmt` prints the canonical layout to stdout and leaves the file alone.
It is also a parse check: if it cannot format the source, the source does not
read. Formatting its output again gives the same text.

> **Watch out:** `fmt` expands a triple-quoted interpolated string containing
> newlines into a `($to_str …)` call, so the preferred interpolation spelling
> is not always what it prints back.

`gene parse` shows what the reader made of a file, with shorthand expanded.
It is useful when a form does not mean what it seems to:

```sh
gene parse greet.gene
# (fn @doc "Say hello." hello [name : Str] : Str ((path gene to_str) "Hello, " name))
```

From inside a program, `$runtime/signature` describes a function or type
([Documenting a function](/docs/book/functions/documenting_a_function)), and
`$runtime/messages` lists the messages a value answers.
`$runtime/messages_of_type` lists the messages a type declares or inherits,
or a protocol's requirements, without constructing a value. Each entry's
`declared_on` is the type or protocol that holds it:

```gene runnable
(let first ($first ($runtime/messages_of_type Error)))
[($size ($runtime/messages_of_type List)) first/name first/declared_on]
# [19 "message" (type Throwable)]
```
