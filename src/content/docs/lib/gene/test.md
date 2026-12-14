# test — The test framework: assertions, groups, examples, hooks, and running suites.

The test framework: assertions, groups, examples, hooks, and running suites.

Built in as `$test/…`.

## Types

- [$test/AssertionFault](/docs/lib/gene/test/~assertion~fault) (177 B)
- [$test/TestResult](/docs/lib/gene/test/~test~result) (48 B)

## Macros

- [$test/after_each](/docs/lib/gene/test/after_each) (65 B)
- [$test/before_each](/docs/lib/gene/test/before_each) — Declares a hook that runs before each example in its group, with the example's fixture. (343 B)
- [$test/context](/docs/lib/gene/test/context) — Groups examples under a description, exactly as describe does. (317 B)
- [$test/describe](/docs/lib/gene/test/describe) — Groups the examples and hooks in its body under a description. (317 B)
- [$test/it](/docs/lib/gene/test/it) — Declares one example with a description, a parameter list ([], or [t] for the fixture), and a… (404 B)

## Functions

- [$test/assert_equal](/docs/lib/gene/test/assert_equal) — Returns nil when the actual value == the expected one, and otherwise raises an AssertionFault… (493 B)
- [$test/assert_raises](/docs/lib/gene/test/assert_raises) — Calls a function once and returns the error it raises when that error is of the given type; it… (534 B)
- [$test/register_example](/docs/lib/gene/test/register_example) (60 B)
- [$test/register_group](/docs/lib/gene/test/register_group) (56 B)
- [$test/register_hook](/docs/lib/gene/test/register_hook) (54 B)
- [$test/run](/docs/lib/gene/test/run) (34 B)
