# A first program

This program keeps the titles of the unfinished items in a todo list:

```gene runnable
(type Todo ^props {^title Str ^done Bool})

(fn unfinished_titles [todos : (List Todo)] : (List Str)
  (todos
    -> $filter (fn [todo] (! todo/done))
    => (fn [todo] todo/title)
    -> $into []))

(let todos
  [(Todo ^title "Learn Gene" ^done true)
   (Todo ^title "Write a small app" ^done false)])

(unfinished_titles todos)
# ["Write a small app"]
```

- `(type Todo ^props {…})` declares a record type with two fields. `^title`
  names a property, and `: Str` is a type annotation.
- `(fn …)` defines a function. Its last expression is its result.
- `todo/done` reads a field through a path.
- `->` passes the whole value to the next step, and `=>` maps each item.
- `$filter` and `$into` come from the standard library. `$filter` is short for
  `gene/filter`.

> **Watch out:** a standard library name always carries its `$`. A bare
> `(println "hi")` fails with `undefined symbol: println`; write
> `($println "hi")`.

Save a program in a file and run it with `gene run todos.gene`
([Getting started](/docs/book/getting_started)).
