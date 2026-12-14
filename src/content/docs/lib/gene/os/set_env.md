# $os/set_env

```gene
$os/set_env [name : Str value] : Nil
```

Sets the environment variable `name` of this process to the Str `value`, or removes it when `value` is `nil`, and returns `nil`. Example: `($os/set_env "MODE" "test")` then `($os/env? "MODE")` is `"test"`. Programs started afterwards inherit the change. A name that is empty or contains `=`, or a value that is not a Str or `nil`, is a fault.

**Errors:** OsError

**See also:** [book/io/the_environment_and_standard_input](/docs/book/io/the_environment_and_standard_input)

**Source:** `src/gene/lib/os.doc.gene:17`
