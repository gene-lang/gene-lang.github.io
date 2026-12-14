# HTML as data

Markup is ordinary node data, built with templates and rendered at the edge.
Rendering escapes text and attribute values:

```gene runnable
(import $html/[render])
(let title "Ada & Grace")
(render `(article ^class "card" (h1 %title)))
# "<article class=\"card\"><h1>Ada &amp; Grace</h1></article>"
```

Because a page is data until it is rendered, it can be built by ordinary
functions and inspected or tested like any value.
