# $net/http_client/request

```gene
$net/http_client/request [^url : Str ^method : Str = "GET" ^headers = nil ^body : Str = "" ^ca_file = nil ^timeout_ms = nil ^max_bytes = nil]
```

Sends an HTTP request to `^url` and returns a Task for the response, with its `status`, `headers`, and `body`; a non-2xx status is an ordinary response.

**Errors:** HttpClientError

**See also:** [book/web/calling_http_services](/docs/book/web/calling_http_services)

**Introduced in:** [`book/web/calling_http_services`](/docs/book/web/calling_http_services)

**Source:** `src/gene/lib/net/http_client.doc.gene:3`
