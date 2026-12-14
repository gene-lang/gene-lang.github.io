# Installing an application

On macOS and Linux, a locked application can be installed under a prefix,
with a launcher in its `bin/`:

```sh
gene pkg resolve
gene install hello --prefix "$HOME/.local" --package-root .
"$HOME/.local/bin/hello"
gene uninstall acme/hello:hello --prefix "$HOME/.local"
```

`gene install` uses the lock offline and checks that the copy builds before
switching the launcher to it. An update keeps the earlier copy, and a running
program keeps its own copy until it exits, so uninstalling never pulls code
out from under it. The installed program no longer needs the source checkout.
