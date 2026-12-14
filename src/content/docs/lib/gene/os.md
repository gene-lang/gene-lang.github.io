# os — Operating-system access: environment, processes, signals, clocks, and standard input.

Operating-system access: environment, processes, signals, clocks, and standard input.

Built in as `$os/…`.

## Types

- [$os/OsError](/docs/lib/gene/os/~os~error) (143 B)

## Functions

- [$os/begin_interrupt](/docs/lib/gene/os/begin_interrupt) (54 B)
- [$os/close_input](/docs/lib/gene/os/close_input) (46 B)
- [$os/end_interrupt](/docs/lib/gene/os/end_interrupt) (50 B)
- [$os/env?](/docs/lib/gene/os/env~3f) (32 B)
- [$os/exec](/docs/lib/gene/os/exec) — Runs a program with literal string arguments and no shell, and returns a map with status… (545 B)
- [$os/exec_async](/docs/lib/gene/os/exec_async) — Runs a program as $os/exec does and returns a Task for the same result map. (461 B)
- [$os/exec_stdio](/docs/lib/gene/os/exec_stdio) (44 B)
- [$os/exec_stdio_async](/docs/lib/gene/os/exec_stdio_async) (56 B)
- [$os/exec_stream](/docs/lib/gene/os/exec_stream) (46 B)
- [$os/exec_stream_async](/docs/lib/gene/os/exec_stream_async) (58 B)
- [$os/executable_path](/docs/lib/gene/os/executable_path) (54 B)
- [$os/exit](/docs/lib/gene/os/exit) (32 B)
- [$os/get_env](/docs/lib/gene/os/get_env) (38 B)
- [$os/launch_dir](/docs/lib/gene/os/launch_dir) (44 B)
- [$os/monotonic_ms](/docs/lib/gene/os/monotonic_ms) (48 B)
- [$os/process_alive?](/docs/lib/gene/os/process_alive~3f) (52 B)
- [$os/process_id](/docs/lib/gene/os/process_id) (44 B)
- [$os/read_input](/docs/lib/gene/os/read_input) (44 B)
- [$os/read_line](/docs/lib/gene/os/read_line) — Reads one line of standard input without its newline, or returns nil at the end of input. (427 B)
- [$os/read_line_async](/docs/lib/gene/os/read_line_async) (54 B)
- [$os/refresh_input](/docs/lib/gene/os/refresh_input) (50 B)
- [$os/set_cwd](/docs/lib/gene/os/set_cwd) (38 B)
- [$os/set_env](/docs/lib/gene/os/set_env) — Sets the environment variable name of this process to the Str value, or removes it when value is… (587 B)
- [$os/spawn_detached](/docs/lib/gene/os/spawn_detached) (52 B)
- [$os/stdin_tty?](/docs/lib/gene/os/stdin_tty~3f) (44 B)
- [$os/stdout_tty?](/docs/lib/gene/os/stdout_tty~3f) (46 B)
- [$os/take_interrupt](/docs/lib/gene/os/take_interrupt) (52 B)
- [$os/wall_ms](/docs/lib/gene/os/wall_ms) (38 B)
