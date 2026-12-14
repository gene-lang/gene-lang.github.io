# Browser code in a server

A browser entry module declares `(fn main [root : EventTarget] : Nil …)`,
which runs with the element it mounts on. A server publishes the entry with
`($web/load "client.gene")` and puts it on a page with
`($web/script asset ^mount "root")`. The compiled files are served at
content-addressed URLs, so a browser caches them safely.

Compiling a client is the slow part of starting a server, so `$web/load` keeps
the finished asset under `web_assets` in the artifact store (`~/.gene/artifacts`,
or `GENE_ARTIFACT_STORE`) and reuses it while the same `gene` executable runs
and every source file it read still has the same contents. A changed file, a
new `gene` build, or a damaged entry compiles again. The newest 64 entries
are kept.

`web_module` marks a block of browser code inside a server module. The block
is compiled for the web profile and served as its own module. It must be an
unconditional top-level declaration, and its name is an asset value that a
page places:

```gene
(web_module page_script
  (fn main [root : EventTarget] : Nil
    ($dom/add_event_listener root "click"
      (fn [event : Any] : Nil
        ($console/log "clicked")))))

(var page_asset page_script)
```

The host compiler accepts the block without running it; only the web build
compiles its body.

Browser bindings live under `$dom`, `$browser`, `$event`, and `$http` in the
web profile. They cover elements, events, history, storage, and requests
back to the server.

`($web/published_routes)` lists every compiled asset a server would serve,
so a server-rendered site can also be exported as static files.
