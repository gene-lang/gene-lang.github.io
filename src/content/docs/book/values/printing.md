# Printing

`$println` prints its arguments separated by spaces and ends the line.
`$print` does not end the line, and `$eprintln` writes to standard error. All
three return `nil`:

```gene runnable
($println "total:" (+ 2 3))
```

This prints `total: 5`.
