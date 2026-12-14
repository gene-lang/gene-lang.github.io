# log — Structured logging: levels, loggers, child loggers, and configurable sinks.

Structured logging: levels, loggers, child loggers, and configurable sinks.

Built in as `$log/…`.

## Types

- [$log/LogLevel](/docs/lib/gene/log/~log~level)

## Functions

- [$log/child](/docs/lib/gene/log/child)
- [$log/debug](/docs/lib/gene/log/debug)
- [$log/emit](/docs/lib/gene/log/emit)
- [$log/enabled?](/docs/lib/gene/log/enabled~3f)
- [$log/error](/docs/lib/gene/log/error)
- [$log/info](/docs/lib/gene/log/info)
- [$log/new_file_logger](/docs/lib/gene/log/new_file_logger)
- [$log/new_logger](/docs/lib/gene/log/new_logger) — Returns a logger with a name under app/, such as app/demo, and an optional ^payload for its records.
- [$log/trace](/docs/lib/gene/log/trace)
- [$log/warn](/docs/lib/gene/log/warn)
- [$log/with](/docs/lib/gene/log/with)

## Macros

- [$log/log_debug](/docs/lib/gene/log/log_debug) — Logs a record at debug level, and skips evaluating the message and payload when that level is off.
- [$log/log_error](/docs/lib/gene/log/log_error)
- [$log/log_info](/docs/lib/gene/log/log_info)
- [$log/log_trace](/docs/lib/gene/log/log_trace)
- [$log/log_warn](/docs/lib/gene/log/log_warn)
