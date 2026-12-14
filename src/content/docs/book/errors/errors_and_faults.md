# Errors and faults

Every raised value is a `Throwable`, and it belongs to one of two branches:

- **`Error`** is for failures a correct program can meet: a missing file,
  bad input, a refused connection. `IoError`, `JsonError`, `HttpError`, and
  your own types sit here.
- **`Fault`** is for defects: a wrong type (`TypeFault`), a misspelled field
  or a missing message (`MessageFault`), an unmatched `match`
  (`MatchFault`), a failed assertion (`AssertionFault`), and `Panic`.

`catch Error` does not catch a Fault. `catch Fault`, `catch Throwable`, or a
specific fault type does:

```gene runnable
(fn attempt [thunk]
  (try (thunk)
    catch Error "error"
    catch Fault "fault"))
[(attempt (fn [] (fail (Error ^_msg "x")))) (attempt (fn [] ($to_int "x")))]
# ["error" "fault"]
```

> **Why:** a defect means the program is wrong, so recovering from it as if it
> were bad input would hide the bug. Keeping faults out of `catch Error` lets a
> handler recover from real failures while defects still surface.
