# Running code you do not trust

`gene run` and `gene eval` run with the permissions of the user who starts
them, and Gene has no ambient permission system. Code that can name `$fs` or
`$os` can use them, and an `Env` or a namespace filter does not change that.

The sandbox loader is what limits untrusted code. It loads a module from a
directory, and grants it only the effectful namespaces you list:

```gene
(let plugin ($runtime/load_sandboxed "plugins/greeter" "main.gene" [] []))
(plugin/shout "hi")
# "HI"
(plugin/peek)
# fails: cannot call $fs/read_text: gene/fs is not defined here
```

- The third argument lists granted namespaces, such as `["fs" "net"]`. Pure
  libraries, such as `$str` and `$json`, are always available.
- The fourth argument lists modules the plugin may share with the host.
  Nothing else outside its directory is reachable.

To bound memory and time as well, bind the call with an execution policy:

```gene
(let invoke
  ($runtime/bind_call plugin/handle [request]
    ^policy {^max_memory_mb 64 ^timeout_ms 2000}))
(invoke)
```

Running past either limit raises a `LimitExceeded` in the caller.
