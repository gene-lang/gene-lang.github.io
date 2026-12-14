# CSS as data

`$css` builds style rules as data and renders them:

```gene runnable
(import $css/[decl render rule])
(render (rule ".card" (decl color "red") (decl padding "1rem")))
# ".card {\n  color: red;\n  padding: 1rem;\n}\n"
```

`$css` also covers media and container queries, `@font-face`, and class names
scoped to one component.
