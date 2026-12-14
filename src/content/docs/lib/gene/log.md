# log — Structured logging: levels, loggers, child loggers, and configurable sinks.

Structured logging: levels, loggers, child loggers, and configurable sinks.

Built in as `$log/…`.

## Types

- [$log/LogLevel](/docs/lib/gene/log/~log~level) (42 B)

## Functions

- [$log/child](/docs/lib/gene/log/child) (36 B)
- [$log/debug](/docs/lib/gene/log/debug) (36 B)
- [$log/emit](/docs/lib/gene/log/emit) (34 B)
- [$log/enabled?](/docs/lib/gene/log/enabled~3f) (42 B)
- [$log/error](/docs/lib/gene/log/error) (36 B)
- [$log/info](/docs/lib/gene/log/info) (34 B)
- [$log/new_file_logger](/docs/lib/gene/log/new_file_logger) (56 B)
- [$log/new_logger](/docs/lib/gene/log/new_logger) — Returns a logger with a name under app/, such as app/demo, and an optional ^payload for its records. (368 B)
- [$log/trace](/docs/lib/gene/log/trace) (36 B)
- [$log/warn](/docs/lib/gene/log/warn) (34 B)
- [$log/with](/docs/lib/gene/log/with) (34 B)

## Macros

- [$log/log_debug](/docs/lib/gene/log/log_debug) — Logs a record at debug level, and skips evaluating the message and payload when that level is off. (315 B)
- [$log/log_error](/docs/lib/gene/log/log_error) (70 B)
- [$log/log_info](/docs/lib/gene/log/log_info) (68 B)
- [$log/log_trace](/docs/lib/gene/log/log_trace) (70 B)
- [$log/log_warn](/docs/lib/gene/log/log_warn) (68 B)
