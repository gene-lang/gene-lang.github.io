# Modules and packages

This chapter splits a program into modules, imports names between them, and
uses other packages as dependencies.

## Sections

- [Modules](/docs/book/modules/modules) — Each source file is a module, and its top-level definitions are what other modules can import. (504 B)
- [Module and package bindings](/docs/book/modules/module_and_package_bindings) — Inside a file, this_mod is the module's mod node and this_pkg is the package map (name, version… (278 B)
- [Importing](/docs/book/modules/importing) — import names what it takes, and ^from names the module, by a path relative to the importing file. (1.2 KB)
- [Importing impls](/docs/book/modules/importing_impls) — An impl is visible in the module that defines it. (781 B)
- [Packages](/docs/book/modules/packages) — A package is a directory with a package.gene manifest. (757 B)
- [Using a dependency](/docs/book/modules/using_a_dependency) — A dependency is imported through the alias its manifest gives it, with ^pkg. (1.5 KB)
