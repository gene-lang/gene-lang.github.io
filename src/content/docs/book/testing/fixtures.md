# Fixtures

Each example gets a fresh, empty property map, `t`, which its hooks and body
share. For each example, the runner:

1. runs each enclosing group's `before_each` hooks, outermost group first;
2. runs the example's body, if setup succeeded;
3. runs the `after_each` hooks, innermost group first, even when setup or the
   body failed.

Values captured from the module or a group are shared between examples. The
runner does not reset them, so put per-example state in `t`.
