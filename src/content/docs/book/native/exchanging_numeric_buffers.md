# Exchanging numeric buffers

Use `$binary/pack_le` to copy a packed numeric buffer into immutable
little-endian bytes. `$binary/unpack_le` takes the destination element type
and copies those bytes into a new buffer. Neither operation makes a List.

```gene runnable
(let samples ($buffer F32 [1.0 -2.5]))
(let raw ($binary/pack_le samples))
(let octets ($binary/unpack_le C/UInt8 raw))
(let restored ($binary/unpack_le F32 raw))
[octets/.to_list restored/.to_list]
# [[0 0 128 63 0 0 32 192] [1.0 -2.5]]
```

The type determines the width. Use fixed-width integer or floating-point
types such as `U16` or `F32`. A partial element raises `DecodeError`.
The bytes contain no type or shape information. Agree on both with the
native library. Ordinary `Buffer/to_bytes` remains specific to `U8`.

For a C function taking a mutable byte pointer and a `size_t` byte count,
bind one `(Buffer C/UInt8)` parameter and pass `octets`. Gene copies the
bytes into temporary storage and writes changes back when the call returns.
To read the changed values, pack `octets` again and unpack the result as
`F32`. The original `samples` and `raw` stay unchanged. The pointer expires
when the native call returns. Copy any data needed by a later GPU operation
into storage the native library owns before returning.
