# Gene on the web

This chapter serves HTTP, calls HTTP services, builds HTML and CSS as data,
and compiles Gene for the browser with the web profile.

## Sections

- [An HTTP server](/docs/book/web/an_http_server) — $net/http serves HTTP. (1.0 KB)
- [Calling HTTP services](/docs/book/web/calling_http_services) — $net/http_client/request sends a request and returns a Task for the response, with its status… (686 B)
- [HTML as data](/docs/book/web/html_as_data) — Markup is ordinary node data, built with templates and rendered at the edge. (442 B)
- [CSS as data](/docs/book/web/css_as_data) — $css builds style rules as data and renders them: (340 B)
- [The web profile](/docs/book/web/the_web_profile) — A module marked ^profile web compiles to JavaScript, with TypeScript declarations and source maps: (1.1 KB)
- [Browser code in a server](/docs/book/web/browser_code_in_a_server) — A browser entry module declares (fn main [root : EventTarget] : Nil …), which runs with the… (1.6 KB)
