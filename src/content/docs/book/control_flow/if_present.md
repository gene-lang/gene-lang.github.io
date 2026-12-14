# if_present

`if_present` tests a value for presence and names it for the arm. The name
is visible in the arm only, and an optional `else` arm runs when the value is
`nil`:

```gene runnable
(fn greeting [options] : Str
  (if_present name options/name
    $"Hello, ${name}!"
    else "Hello!"))
[(greeting {^name "Ada"}) (greeting {})]
# ["Hello, Ada!" "Hello!"]
```

The value is evaluated once. Presence is the test, so `false`, `0`, and `""`
take the arm. To leave a function early when a value is missing, bind it with
`??` instead, as in `(let task (?? (find_task id) (return nil)))`.
