# Errors

This chapter raises and handles errors, separates recoverable errors from
defects, declares which errors a function may raise, and chooses how strictly
that is checked.

## Sections

- [Raising an error](/docs/book/errors/raising_an_error) — An error is a value of a type whose parent is Error. (1.4 KB)
- [Catching errors](/docs/book/errors/catching_errors) — try runs its body, and a catch clause names the type it handles. (943 B)
- [Errors and faults](/docs/book/errors/errors_and_faults) — Every raised value is a Throwable, and it belongs to one of two branches: (1017 B)
- [Declaring errors](/docs/book/errors/declaring_errors) — ^errors [T …] declares the errors a function may let escape. (844 B)
- [Cleanup](/docs/book/errors/cleanup) — ensure runs on the way out of a try whether the body succeeded or failed. (466 B)
- [Causes and messages](/docs/book/errors/causes_and_messages) — ^_cause keeps the error that led to this one, so a boundary can report its own error without… (1.0 KB)
- [Panics and assertions](/docs/book/errors/panics_and_assertions) — (panic value) raises a Panic carrying the value. (412 B)
- [How strictly errors are checked](/docs/book/errors/how_strictly_errors_are_checked) — By default, error rows are checked at run time, and nothing is required ahead of time. (1023 B)
