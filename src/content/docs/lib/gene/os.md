# os — Operating-system access: environment, processes, signals, clocks, and standard input.

Operating-system access: environment, processes, signals, clocks, and standard input.

Built in as `$os/…`.

## Types

- [$os/OsError](/docs/lib/gene/os/~os~error)

## Functions

- [$os/begin_interrupt](/docs/lib/gene/os/begin_interrupt)
- [$os/close_input](/docs/lib/gene/os/close_input)
- [$os/end_interrupt](/docs/lib/gene/os/end_interrupt)
- [$os/env?](/docs/lib/gene/os/env~3f)
- [$os/exec](/docs/lib/gene/os/exec) — Runs a program with literal string arguments and no shell, and returns a map with status…
- [$os/exec_async](/docs/lib/gene/os/exec_async) — Runs a program as $os/exec does and returns a Task for the same result map.
- [$os/exec_stdio](/docs/lib/gene/os/exec_stdio)
- [$os/exec_stdio_async](/docs/lib/gene/os/exec_stdio_async)
- [$os/exec_stream](/docs/lib/gene/os/exec_stream)
- [$os/exec_stream_async](/docs/lib/gene/os/exec_stream_async)
- [$os/executable_path](/docs/lib/gene/os/executable_path)
- [$os/exit](/docs/lib/gene/os/exit)
- [$os/get_env](/docs/lib/gene/os/get_env)
- [$os/launch_dir](/docs/lib/gene/os/launch_dir)
- [$os/monotonic_ms](/docs/lib/gene/os/monotonic_ms)
- [$os/process_alive?](/docs/lib/gene/os/process_alive~3f)
- [$os/process_id](/docs/lib/gene/os/process_id)
- [$os/read_input](/docs/lib/gene/os/read_input)
- [$os/read_line](/docs/lib/gene/os/read_line) — Reads one line of standard input without its newline, or returns nil at the end of input.
- [$os/read_line_async](/docs/lib/gene/os/read_line_async)
- [$os/refresh_input](/docs/lib/gene/os/refresh_input)
- [$os/set_cwd](/docs/lib/gene/os/set_cwd)
- [$os/set_env](/docs/lib/gene/os/set_env) — Sets the environment variable name of this process to the Str value, or removes it when value is…
- [$os/spawn_detached](/docs/lib/gene/os/spawn_detached)
- [$os/stdin_tty?](/docs/lib/gene/os/stdin_tty~3f)
- [$os/stdout_tty?](/docs/lib/gene/os/stdout_tty~3f)
- [$os/take_interrupt](/docs/lib/gene/os/take_interrupt)
- [$os/wall_ms](/docs/lib/gene/os/wall_ms)
