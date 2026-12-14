# Functions

This chapter defines functions, annotates them, passes optional, named, and
rest arguments, and describes functions as values.

## Sections

- [Defining functions](/docs/book/functions/defining_functions) — fn defines a function: a name, a parameter list in brackets, and a body.
- [Type annotations](/docs/book/functions/type_annotations) — : T after a parameter checks the argument, and : T after the parameter list checks the result.
- [Optional arguments](/docs/book/functions/optional_arguments) — A parameter may be left out only when it declares a default with =.
- [Named arguments](/docs/book/functions/named_arguments) — A parameter written with ^ is passed by name, at the declaration and at the call:
- [Rest arguments and spread](/docs/book/functions/rest_arguments_and_spread) — A parameter ending in ...
- [Closures](/docs/book/functions/closures) — A function made inside another keeps the bindings it uses, even after the outer function returns:
- [Early return](/docs/book/functions/early_return) — return leaves the function at once with a value:
- [Wrapping with #@](/docs/book/functions/wrapping_with) — #@ reads the next two forms as a call of the first on the second, so #@f x is (f x).
- [Documenting a function](/docs/book/functions/documenting_a_function) — @doc attaches a description to a function, and $runtime/signature describes a function without…
