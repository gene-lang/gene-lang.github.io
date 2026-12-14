# runtime — Runtime reflection and control: declarations, signatures, messages, modules, and sandboxing.

Runtime reflection and control: declarations, signatures, messages, modules, and sandboxing.

Built in as `$runtime/…`.

## Functions

- [$runtime/bind_call](/docs/lib/gene/runtime/bind_call) — Returns a function that calls a callable with a List of arguments, bounded by a ^policy of…
- [$runtime/bind_shape](/docs/lib/gene/runtime/bind_shape)
- [$runtime/callable?](/docs/lib/gene/runtime/callable~3f)
- [$runtime/configure_module](/docs/lib/gene/runtime/configure_module)
- [$runtime/constructor_signature](/docs/lib/gene/runtime/constructor_signature)
- [$runtime/context](/docs/lib/gene/runtime/context)
- [$runtime/execution_budget](/docs/lib/gene/runtime/execution_budget)
- [$runtime/gc_stats](/docs/lib/gene/runtime/gc_stats)
- [$runtime/load_sandboxed](/docs/lib/gene/runtime/load_sandboxed) — Loads a module from a directory with access only to the effectful namespaces and shared modules…
- [$runtime/messages](/docs/lib/gene/runtime/messages)
- [$runtime/messages_of_type](/docs/lib/gene/runtime/messages_of_type) — Returns a List describing the messages a Type declares or inherits, or a Protocol's…
- [$runtime/require_root_lane](/docs/lib/gene/runtime/require_root_lane)
- [$runtime/sandbox_namespaces](/docs/lib/gene/runtime/sandbox_namespaces)
- [$runtime/sandbox_transaction](/docs/lib/gene/runtime/sandbox_transaction)
- [$runtime/signature](/docs/lib/gene/runtime/signature) — Returns a description of a callable's parameters, result, and @doc without calling it.
- [$runtime/with_context](/docs/lib/gene/runtime/with_context)
