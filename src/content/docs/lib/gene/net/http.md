# net/http — HTTP servers, requests, responses, routing, streaming, and WebSockets.

HTTP servers, requests, responses, routing, streaming, and WebSockets.

Built in as `$net/http/…`.

## Types

- [$net/http/HttpError](/docs/lib/gene/net/http/~http~error)
- [$net/http/Request](/docs/lib/gene/net/http/~request)
- [$net/http/RequestMsg](/docs/lib/gene/net/http/~request~msg)
- [$net/http/Response](/docs/lib/gene/net/http/~response)
- [$net/http/Server](/docs/lib/gene/net/http/~server)
- [$net/http/StreamRequest](/docs/lib/gene/net/http/~stream~request)
- [$net/http/StreamResponse](/docs/lib/gene/net/http/~stream~response)

## Functions

- [$net/http/actor_pool](/docs/lib/gene/net/http/actor_pool)
- [$net/http/bytes](/docs/lib/gene/net/http/bytes)
- [$net/http/html](/docs/lib/gene/net/http/html)
- [$net/http/json](/docs/lib/gene/net/http/json)
- [$net/http/listen](/docs/lib/gene/net/http/listen) — Opens a server on ^host and ^port (0 picks a free one, which server/port reports) and returns…
- [$net/http/not_found](/docs/lib/gene/net/http/not_found)
- [$net/http/redirect](/docs/lib/gene/net/http/redirect)
- [$net/http/route](/docs/lib/gene/net/http/route)
- [$net/http/serve](/docs/lib/gene/net/http/serve) — Serves requests on a listening server, calling the ^handler function with each request in its…
- [$net/http/status](/docs/lib/gene/net/http/status)
- [$net/http/stop](/docs/lib/gene/net/http/stop)
- [$net/http/stream](/docs/lib/gene/net/http/stream)
- [$net/http/supervisor_policy](/docs/lib/gene/net/http/supervisor_policy)
- [$net/http/text](/docs/lib/gene/net/http/text) — Returns a text/plain response with a status and a body.
- [$net/http/ws_accept](/docs/lib/gene/net/http/ws_accept)
- [$net/http/ws_close](/docs/lib/gene/net/http/ws_close)
- [$net/http/ws_queued](/docs/lib/gene/net/http/ws_queued)
- [$net/http/ws_send](/docs/lib/gene/net/http/ws_send)
- [$net/http/ws_try_send](/docs/lib/gene/net/http/ws_try_send)
