# Building a package

`gene build` builds a target that a package's manifest declares, such as an
application:

```sh
gene build hello
# Built acme/hello:hello -> .gene/build/dev/…/gene_application-hello
gene build --all --profile release --jobs 4
```

- The build snapshots the package's sources and reuses earlier artifacts
  when nothing they depend on has changed.
- `--locked` keeps the resolved dependency graph, `--offline` never fetches
  missing sources, and `--explain` says why each step ran or was reused.
- `gene run --snapshot file.gene` runs a package from the same captured
  sources instead of the files being edited, and records what ran. When
  `file.gene` is a declared application's entry, the compiled bundle is built
  once and reused by later starts; any other entry compiles from the captured
  sources each time.
