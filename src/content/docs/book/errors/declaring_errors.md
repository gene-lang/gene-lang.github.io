# Declaring errors

`^errors [T …]` declares the errors a function may let escape. An error that
the row does not cover raises a `ContractViolation` at the function, with
the original error as its cause:

```gene runnable
(type ParseError : Error)
(fn quiet [] ^errors []
  (fail (ParseError ^_msg "bad input")))
(try (quiet)
  catch ContractViolation [$err/.message $err/_cause/.message])
# ["function 'quiet' raised an undeclared error" "bad input"]
```

- `^errors []` lets no ordinary error escape.
- `^errors [ParseError]` lets `ParseError` and its subtypes escape.
- `^errors [Error]` lets any ordinary error escape.
- `^errors [AdHocError]` lets `(fail "text")` escape. A library declares a
  type that names its case instead ([Raising an error](/docs/book/errors/raising_an_error)).

Faults are never checked by rows, so they pass through every row.
