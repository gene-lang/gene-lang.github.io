# $net/http/listen

```gene
$net/http/listen [server = nil ^host = nil ^port = nil ^tls = nil]
```

Opens a server on `^host` and `^port` (`0` picks a free one, which `server/port` reports) and returns it, for `serve`.

**Errors:** HttpError

**See also:** [book/web/an_http_server](/docs/book/web/an_http_server)

**Introduced in:** [`book/web/an_http_server`](/docs/book/web/an_http_server)

**Source:** `src/gene/lib/net/http.doc.gene:3`
