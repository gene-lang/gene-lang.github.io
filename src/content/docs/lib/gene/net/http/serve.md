# $net/http/serve

```gene
$net/http/serve [server handler = nil ^routes = nil ^max_requests = nil ^request_timeout_ms = nil ^on_error = nil]
```

Serves requests on a listening server, calling the `^handler` function with each request in its own task; the handler returns a response.

**Errors:** HttpError

**See also:** [book/web/an_http_server](/docs/book/web/an_http_server)

**Introduced in:** [`book/web/an_http_server`](/docs/book/web/an_http_server)

**Source:** `src/gene/lib/net/http.doc.gene:10`
