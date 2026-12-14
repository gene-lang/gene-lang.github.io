# An HTTP server

`$net/http` serves HTTP. `listen` opens a port, and `serve` hands each
request to a handler function, which returns a response:

```gene
(import $net/http/[listen serve text])

(fn handle [request]
  (match request/path
    when "/" (text 200 "Hello from Gene")
    else (text 404 "Not found")))

(fn main [args]
  (let server (listen ^host "127.0.0.1" ^port 8080))
  (serve server ^handler handle)
  0)
```

```sh
gene run server.gene &
curl http://127.0.0.1:8080/
# Hello from Gene
```

- Each request runs as its own task. A handler that waits, on a database or
  another service, does not hold up the others.
- `^port 0` picks a free port, and `server/port` reports it.
- A port already in use raises an `HttpError` whose `code` is
  `address_in_use`.

The server also handles routing, request limits, timeouts, streamed request
and response bodies, and WebSockets. The reference documents each one under
`lib/gene/net/http`. The [Todo app](https://github.com/gene-lang/gene/blob/main/examples/todo_app/src/main.gene)
puts routes, forms, SQLite, and browser code together.
