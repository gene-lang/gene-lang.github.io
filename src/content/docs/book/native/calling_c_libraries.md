# Calling C libraries

`$ffi/open` loads a shared library, and `$ffi/bind` binds one of its
functions with its C parameter and result types:

```gene
(let libc ($ffi/open "/usr/lib/libSystem.B.dylib"))
(let abs ($ffi/bind libc "abs" [C/Int] C/Int))
(abs -5)
# 5
```

The `C/…` types (`C/Int`, `C/Double`, `C/CStr`, `C/Ptr`, and the rest)
describe the C signature, and arguments are checked against them on each
call. A module can also declare bindings with `ffi/fn` and name a C struct
with `ffi/struct`:

```gene
(ffi/struct sqlite3_stmt ^fields [])
(type Stmt ^native {^abi sqlite3_stmt ^lifecycle manual})

(ffi/fn sqlite3_step
  ^library libsqlite3
  ^symbol "sqlite3_step"
  [stmt : Stmt] : C/Int)
```

A native type can own messages that point at native functions. `^native`
names a function whose first parameter is the receiver; the message lists the
remaining parameters and the result, and takes no body:

```gene
(ffi/fn sqlite3_column_count
  ^library libsqlite3 ^symbol "sqlite3_column_count"
  [stmt : Stmt] : C/Int)
(type Stmt ^native {^abi sqlite3_stmt ^lifecycle manual}
  (message column_count [] : I64 ^native sqlite3_column_count))

(fn width [stmt : Stmt] : I64 (stmt .column_count))
```

`(stmt .column_count)` in typed-native code lowers to a direct C call. Declare
the function before the type, and give the message a result type; a function
that does not accept the receiver, or whose other parameters or result differ
from the message, fails when the type is declared. A send is only lowered when
no type with a parent declares a message of the same name.

A package can build its own C sources with a `c_library` recipe in its
manifest, and load the result with `$pkg/native_binary` or
`$pkg/native_module`. `gene compile --target c` compiles a typed subset of
Gene to C. It is experimental, and [the native
example](https://github.com/gene-lang/gene/blob/main/examples/native/README.md) shows the whole workflow.

On macOS, if the default SDK cannot link, Gene tries the other installed SDKs,
newest first, and exports the first that links as `SDKROOT` before it plans a
native build. Finding it takes a trial link per SDK, so the choice is kept in
`~/.gene/c-sdk-selection.json` and reused until the compiler, the selected
developer directory, or the contents of the SDK directory change. Set
`SDKROOT` yourself to choose an SDK; Gene never probes or overrides it.

> **Watch out:** native code runs in your process with your permissions.
> Loading a library is trusting it; nothing in Gene can sandbox native code.
