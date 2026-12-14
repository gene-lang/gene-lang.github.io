# Naming

- **snake_case** is used for every name a program writes: functions,
  bindings, fields, and namespaces, as in `unfinished_titles` or
  `^due_date`.
- **Types and protocols start with an uppercase letter.** `(type thing …)`
  fails with `type 'thing' must start uppercase`, because lowercase names
  are for namespaces and functions.
- **A trailing `?`** marks a predicate, as in `$present?` or `contains?`. A
  record field cannot end in `?`: optionality belongs to the field's type,
  written `^nickname Str?`.
- **A trailing `!`** makes a function an fexpr. An fexpr receives its
  arguments as unevaluated syntax:

```gene runnable
(fn quote_it! [form] form)
(quote_it! (+ 1 2))
# (+ 1 2)
```

Because the name says so, a reader can tell at the call site that the
arguments are not evaluated. Mutation methods therefore use plain names,
such as `push` and `put`, not a `!` suffix.
