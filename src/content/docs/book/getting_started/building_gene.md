# Building Gene

Gene builds with Nim 2.4.2 or later. From a checkout:

```sh
nimble build
bin/gene --version
```

`nimble build` builds `bin/gene` and its companion tools (the formatter, the
language server, and the viewer) in release mode. `nimble debug` builds an
instrumented debug binary instead, which runs much slower. `--version` says
which one you have:

```text
Gene 0.1.0 (release; macosx/arm64; Nim 2.4.2; mm=orc; nim-opt=speed; …)
```

The examples below write `gene` for `bin/gene`.
