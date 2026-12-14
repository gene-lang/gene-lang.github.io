# $binary/unpack_le

```gene
$binary/unpack_le [element_type bytes : Bytes] : Buffer
```

Copies little-endian Bytes into a new packed Buffer of the given fixed-width numeric type. A partial element raises DecodeError. Use C/UInt8 for a mutable byte argument to a C function.

**Errors:** DecodeError

**See also:** [book/native/exchanging_numeric_buffers](/docs/book/native/exchanging_numeric_buffers)

**Introduced in:** [`book/native/exchanging_numeric_buffers`](/docs/book/native/exchanging_numeric_buffers)

**Source:** `src/gene/lib/binary.doc.gene:10`
