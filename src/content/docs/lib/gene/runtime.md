# runtime — Runtime reflection and control: declarations, signatures, messages, modules, and sandboxing.

Runtime reflection and control: declarations, signatures, messages, modules, and sandboxing.

Built in as `$runtime/…`.

## Functions

- [$runtime/bind_call](/docs/lib/gene/runtime/bind_call) — Returns a function that calls a callable with a List of arguments, bounded by a ^policy of… (543 B)
- [$runtime/bind_shape](/docs/lib/gene/runtime/bind_shape) (54 B)
- [$runtime/callable?](/docs/lib/gene/runtime/callable~3f) (52 B)
- [$runtime/configure_module](/docs/lib/gene/runtime/configure_module) (66 B)
- [$runtime/constructor_signature](/docs/lib/gene/runtime/constructor_signature) (76 B)
- [$runtime/context](/docs/lib/gene/runtime/context) (48 B)
- [$runtime/execution_budget](/docs/lib/gene/runtime/execution_budget) (66 B)
- [$runtime/gc_stats](/docs/lib/gene/runtime/gc_stats) (50 B)
- [$runtime/load_sandboxed](/docs/lib/gene/runtime/load_sandboxed) — Loads a module from a directory with access only to the effectful namespaces and shared modules… (528 B)
- [$runtime/messages](/docs/lib/gene/runtime/messages) (50 B)
- [$runtime/messages_of_type](/docs/lib/gene/runtime/messages_of_type) — Returns a List describing the messages a Type declares or inherits, or a Protocol's… (432 B)
- [$runtime/require_root_lane](/docs/lib/gene/runtime/require_root_lane) (68 B)
- [$runtime/sandbox_namespaces](/docs/lib/gene/runtime/sandbox_namespaces) (70 B)
- [$runtime/sandbox_transaction](/docs/lib/gene/runtime/sandbox_transaction) (72 B)
- [$runtime/signature](/docs/lib/gene/runtime/signature) — Returns a description of a callable's parameters, result, and @doc without calling it. (433 B)
- [$runtime/with_context](/docs/lib/gene/runtime/with_context) (86 B)
