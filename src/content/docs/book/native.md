# Native code, builds, and deployment

This chapter builds and installs applications, calls C libraries, and runs
code you do not trust.

## Sections

- [Building a package](/docs/book/native/building_a_package) — gene build builds a target that a package's manifest declares, such as an application: (840 B)
- [Installing an application](/docs/book/native/installing_an_application) — On macOS and Linux, a locked application can be installed under a prefix, with a launcher in its… (611 B)
- [Calling C libraries](/docs/book/native/calling_c_libraries) — $ffi/open loads a shared library, and $ffi/bind binds one of its functions with its C parameter… (2.5 KB)
- [Exchanging numeric buffers](/docs/book/native/exchanging_numeric_buffers) — Use $binary/pack_le to copy a packed numeric buffer into immutable little-endian bytes. (1.3 KB)
- [Running code you do not trust](/docs/book/native/running_code_you_do_not_trust) — gene run and gene eval run with the permissions of the user who starts them, and Gene has no… (1.1 KB)
