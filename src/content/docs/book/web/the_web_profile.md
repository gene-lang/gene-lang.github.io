# The web profile

A module marked `^profile web` compiles to JavaScript, with TypeScript
declarations and source maps:

```gene
(mod browser ^profile web)
(fn double [value : Int] : Int (* value 2))
```

```sh
gene build --target web --out-dir web-out browser.gene
```

```js
import { double } from "./web-out/browser.mjs";
console.log(double(21n)); // 42n
```

| Gene | JavaScript |
| --- | --- |
| Int, F64 | bigint, number |
| `nil` | `null`; a host `undefined` reads as `nil` |
| List | Array |
| property map | Object |
| record type | an instance of a generated class |

The profile is a checked subset of Gene. It supports annotated functions,
macros, types and protocols, `match`, paths, collections, Streams, an async
subset, and checked DOM and JavaScript interop. It rejects what it does not
support, such as fexprs, `eval`, actors, channels, and native FFI, instead
of running it differently. Module-level `var` is rejected too, because
module state has no initialization order there.

> **Watch out:** the web profile requires both arithmetic operands to have the
> same type. `(+ 1 2.5)` runs on the VM, but on the web it needs an explicit
> `($to_float 1)`.
