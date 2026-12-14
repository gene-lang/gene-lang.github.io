# Logging

`$log` writes structured log records. A logger has a name, and each record a
level, a message, and an optional payload:

```gene
(import $log/[log_debug new_logger])
(let logger (new_logger "app/demo" ^payload {^component "example"}))
(logger .info "ready" ^payload {^items 3})
(logger .warn "disk almost full")
(log_debug logger $"details: $(expensive_summary)")
```

- A logger's name sits under `app/`, as in `app/demo`. `(new_logger "demo")`
  fails with `log/new_logger names must be in the app/* namespace`.
- With no configuration, records at `warn` and above go to standard error,
  one Gene data record per line (`^schema "gene.log.v1"`), with the time,
  level, logger, message, payload, and source location.
- `gene run --log-config path` selects routes and levels.
- Level messages, such as `.info`, evaluate their arguments right away. The
  `log_*` macros, such as `log_debug`, skip evaluating the message and
  payload when the level is off, so expensive details cost nothing.

An application configures where logs go. A library should take or create a
named logger, never configure routes.
