# Testing

This chapter checks assumptions with assertions, writes test examples
grouped with `describe` and `it`, shares setup through fixtures, and runs
tests with `gene test`.

## Sections

- [Assertions](/docs/book/testing/assertions) — $assert checks a condition.
- [Writing examples](/docs/book/testing/writing_examples) — A spec file groups examples with describe and declares each one with it.
- [Fixtures](/docs/book/testing/fixtures) — Each example gets a fresh, empty property map, t, which its hooks and body share.
- [Running tests](/docs/book/testing/running_tests) — gene test finds every tests/**/*_spec.gene, loads the files, and runs their examples in…
- [Testing what documentation shows](/docs/book/testing/testing_what_documentation_shows) — A gene runnable block in the project's Markdown runs as part of the project's test suite, so an…
