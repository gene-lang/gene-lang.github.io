# io — Reader and writer protocols and the helpers that copy, flush, and open streams.

Reader and writer protocols and the helpers that copy, flush, and open streams.

Built in as `$io/…`.

## Types

- [$io/FileReader](/docs/lib/gene/io/~file~reader) (44 B)
- [$io/FileWriter](/docs/lib/gene/io/~file~writer) (44 B)
- [$io/IoBackpressure](/docs/lib/gene/io/~io~backpressure) (171 B)
- [$io/IoBusy](/docs/lib/gene/io/~io~busy) (139 B)
- [$io/IoClosed](/docs/lib/gene/io/~io~closed) (147 B)
- [$io/IoError](/docs/lib/gene/io/~io~error) (143 B)
- [$io/PipeReader](/docs/lib/gene/io/~pipe~reader) (44 B)
- [$io/PipeWriter](/docs/lib/gene/io/~pipe~writer) (44 B)
- [$io/TcpListener](/docs/lib/gene/io/~tcp~listener) (260 B)
- [$io/TcpStream](/docs/lib/gene/io/~tcp~stream) (42 B)

## Protocols

- [$io/AsyncReader](/docs/lib/gene/io/~async~reader) (113 B)
- [$io/AsyncWriter](/docs/lib/gene/io/~async~writer) (170 B)
- [$io/IoResource](/docs/lib/gene/io/~io~resource) — The protocol of resources that close: close closes one, and wait_closed waits until its work is… (457 B)

## Functions

- [$io/_retain_cleanup](/docs/lib/gene/io/~5fretain_cleanup) (54 B)
- [$io/copy](/docs/lib/gene/io/copy) (32 B)
- [$io/flush_stdout](/docs/lib/gene/io/flush_stdout) (48 B)
- [$io/open_read](/docs/lib/gene/io/open_read) (42 B)
- [$io/open_write](/docs/lib/gene/io/open_write) (44 B)
- [$io/pipe](/docs/lib/gene/io/pipe) (32 B)
- [$io/tcp_connect](/docs/lib/gene/io/tcp_connect) (46 B)
- [$io/tcp_listen](/docs/lib/gene/io/tcp_listen) (44 B)
- [$io/write_all](/docs/lib/gene/io/write_all) (42 B)
