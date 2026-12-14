# Absence

`nil` is the one value that means "nothing here". These all give `nil`:

- a missing key;
- an omitted optional field;
- an index past the end;
- a path step through `nil`;
- a function whose last form is a statement;
- a binding declared without a value.

`(?? value fallback)` gives the fallback only when the value is `nil`, so
`false` stays `false`. Prefer `($present? x)` to `(! ($absent? x))` when a
branch tests presence; `$present?` and `$absent?` test for `nil`:

```gene runnable
(let person {^name "Ada"})
[person/nickname
 (?? person/nickname "anonymous")
 (?? false "fallback")
 ($present? false)
 ($absent? nil)]
# [nil "anonymous" false true true]
```

Presence is not truthiness: `false`, `0`, `""`, and empty collections are
all present. In a type, `T?` means "a `T` or `nil`", and `Present` is every
value except `nil`.

> **Why:** with a single absence value, there is one test for "nothing
> here", and `??`, `$present?`, and `T?` cover every case. A mistake is
> kept apart from absence: a misspelled field raises instead of reading
> `nil` ([Missing and wrong reads](/docs/book/names/missing_and_wrong_reads)).
