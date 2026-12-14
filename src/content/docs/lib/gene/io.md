# io — Reader and writer protocols and the helpers that copy, flush, and open streams.

Reader and writer protocols and the helpers that copy, flush, and open streams.

Built in as `$io/…`.

## Types

- [$io/FileReader](/docs/lib/gene/io/~file~reader)
- [$io/FileWriter](/docs/lib/gene/io/~file~writer)
- [$io/IoBackpressure](/docs/lib/gene/io/~io~backpressure)
- [$io/IoBusy](/docs/lib/gene/io/~io~busy)
- [$io/IoClosed](/docs/lib/gene/io/~io~closed)
- [$io/IoError](/docs/lib/gene/io/~io~error)
- [$io/PipeReader](/docs/lib/gene/io/~pipe~reader)
- [$io/PipeWriter](/docs/lib/gene/io/~pipe~writer)
- [$io/TcpListener](/docs/lib/gene/io/~tcp~listener)
- [$io/TcpStream](/docs/lib/gene/io/~tcp~stream)

## Protocols

- [$io/AsyncReader](/docs/lib/gene/io/~async~reader)
- [$io/AsyncWriter](/docs/lib/gene/io/~async~writer)
- [$io/IoResource](/docs/lib/gene/io/~io~resource) — The protocol of resources that close: close closes one, and wait_closed waits until its work is…

## Functions

- [$io/_retain_cleanup](/docs/lib/gene/io/~5fretain_cleanup)
- [$io/copy](/docs/lib/gene/io/copy)
- [$io/flush_stdout](/docs/lib/gene/io/flush_stdout)
- [$io/open_read](/docs/lib/gene/io/open_read)
- [$io/open_write](/docs/lib/gene/io/open_write)
- [$io/pipe](/docs/lib/gene/io/pipe)
- [$io/tcp_connect](/docs/lib/gene/io/tcp_connect)
- [$io/tcp_listen](/docs/lib/gene/io/tcp_listen)
- [$io/write_all](/docs/lib/gene/io/write_all)
