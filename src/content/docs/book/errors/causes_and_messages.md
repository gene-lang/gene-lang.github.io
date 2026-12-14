# Causes and messages

`^_cause` keeps the error that led to this one, so a boundary can report its
own error without losing the original:

```gene runnable
(type ConfigError : Error)
(type FileMissing : Error)
(try
  (try (fail (FileMissing ^_msg "settings.json not found"))
    catch FileMissing
      (fail (ConfigError ^_msg "cannot load config" ^_cause $err)))
  catch ConfigError [$err/.message $err/_cause/.message])
# ["cannot load config" "settings.json not found"]
```

A type can compute its message by overriding `message`, with exactly the
signature `[] : Str ^errors []`:

```gene runnable
(type StatusError : Error ^props {^status Int}
  (message message [] : Str ^errors [] ^^override
    $"request failed with status ${self/status}"))
(try (fail (StatusError ^status 404))
  catch StatusError $err/.message)
# "request failed with status 404"
```

An error without a message has the message `""`. A handler holding an error
of unknown type can probe a field, such as `$err/code`, and gets `nil` when
it is not there.
