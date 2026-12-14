# Functions

This chapter defines functions, annotates them, passes optional, named, and
rest arguments, and describes functions as values.

## Sections

- [Defining functions](/docs/book/functions/defining_functions) — fn defines a function: a name, a parameter list in brackets, and a body. (484 B)
- [Type annotations](/docs/book/functions/type_annotations) — : T after a parameter checks the argument, and : T after the parameter list checks the result. (745 B)
- [Optional arguments](/docs/book/functions/optional_arguments) — A parameter may be left out only when it declares a default with =. (1.0 KB)
- [Named arguments](/docs/book/functions/named_arguments) — A parameter written with ^ is passed by name, at the declaration and at the call: (763 B)
- [Rest arguments and spread](/docs/book/functions/rest_arguments_and_spread) — A parameter ending in ... (909 B)
- [Closures](/docs/book/functions/closures) — A function made inside another keeps the bindings it uses, even after the outer function returns: (243 B)
- [Early return](/docs/book/functions/early_return) — return leaves the function at once with a value: (397 B)
- [Wrapping with #@](/docs/book/functions/wrapping_with) — #@ reads the next two forms as a call of the first on the second, so #@f x is (f x). (485 B)
- [Documenting a function](/docs/book/functions/documenting_a_function) — @doc attaches a description to a function, and $runtime/signature describes a function without… (479 B)
