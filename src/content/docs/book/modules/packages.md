# Packages

A package is a directory with a `package.gene` manifest. `gene pkg init --app`
creates one for an application. The manifest is data: the package's name,
its version, what it provides, and what it depends on:

```gene
{^format 1
 ^name "acme/hello"
 ^version "0.1.0"
 ^applications [(application "hello" ^entry "src/main.gene")]
 ^dependencies {
   ^utils (dep "acme/utils" "0.1.0" ^path "../utils")}}
```

A library package names its entry module instead:

```gene
{^format 1
 ^name "acme/utils"
 ^version "0.1.0"
 ^library {^entry "src/utils.gene"}}
```

Package names are `owner/name` in snake_case. The `gene` and `genex` owners
are reserved for the project: `gene/…` for the runtime and its packages,
`genex/…` for experimental packages.
