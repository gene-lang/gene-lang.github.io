# Defining functions

`fn` defines a function: a name, a parameter list in brackets, and a body.
The body's last expression is the result. Without a name, `fn` makes an
anonymous function, which is an ordinary value:

```gene runnable
(fn square [n] (* n n))
(let add_one (fn [n] (+ n 1)))
[(square 5) (add_one 5) ((fn [x] (* x 10)) 4)]
# [25 6 40]
```

Functions can be passed to other functions and returned from them:

```gene runnable
($map [1 2 3] (fn [n] (* n 2)))
# [2 4 6]
```
