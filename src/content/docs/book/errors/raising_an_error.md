# Raising an error

An error is a value of a type whose parent is `Error`. `fail` raises it, and
`^_msg` gives it a message:

```gene runnable
(type InputError : Error ^props {^field Str})
(fn check_age [age : Int] : Int
  (if (< age 0)
    (fail (InputError ^field "age" ^_msg "age must not be negative"))
    else age))
(try (check_age -1)
  catch InputError [$err/field $err/.message])
# ["age" "age must not be negative"]
```

`(fail "text")` is shorthand for `(fail (AdHocError ^_msg "text"))`. An
`AdHocError` is an ordinary `Error` with no type of its own, so a caller can
tell it from other failures only by its message:

```gene runnable
(try (fail "no such user")
  catch AdHocError $err/.message)
# "no such user"
```

`fail` takes an error value or a `Str`. Any other value raises a `TypeFault`.

> **Watch out:** a library does not write `(fail "text")`. A caller cannot
> `catch` one failure of yours without catching all of them, and a `^errors`
> row cannot promise it. Raise an error type that matches the case: an
> existing one such as `IoError` or `JsonError`, or your own, as `InputError`
> above. Keep `(fail "text")` for scripts, tests, and failures nobody will
> handle.

> **Why:** the shorthand raises an `AdHocError`, not a bare `Error`, so a
> function that uses it can declare `^errors [AdHocError]` without declaring
> `Error`, which would let every other error through too
> ([Declaring errors](/docs/book/errors/declaring_errors)).
