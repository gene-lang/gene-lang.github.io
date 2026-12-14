# Calling HTTP services

`$net/http_client/request` sends a request and returns a Task for the
response, with its `status`, `headers`, and `body`:

```gene
(import $net/http_client/[request])
(let response (await (request ^url "http://127.0.0.1:8080/")))
[response/status response/body]
# [200 "Hello from Gene"]
```

- A non-2xx status is an ordinary response. A failed connection raises an
  `HttpClientError`.
- Redirects are returned, not followed.
- TLS certificates are verified. `^ca_file` adds a CA.
- Credentials and cookies are plain request headers; there is no automatic
  store.

`$net/http_client/open` makes a reusable client that keeps connections open
between requests.
