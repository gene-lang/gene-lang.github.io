# Importing impls

An impl is visible in the module that defines it. To use it elsewhere, mark
it `^^export` and bring it in with `import_impl`:

```gene
# show_widget.gene
(import Shown Widget ^from "./shapes")
(impl Shown for Widget ^^export
  (message show [] : Str $"widget ${self/name}"))
```

```gene
# main.gene
(import Shown Widget ^from "./shapes")
(import_impl Shown for Widget ^from "./show_widget")
($println ((Widget ^name "w1") .Shown:show))
```

Without the `import_impl`, the send fails with
`no implementation of message 'show' for Widget`. `import_impl` can go
anywhere `import` can, and the impl is visible where an `import` at that spot
would bind its names. Two different impls of the same pair in view at once
are a conflict, and import order never picks one.
