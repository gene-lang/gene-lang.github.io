# Pipelines

`->` passes a value into the first argument of the next call, and `_` puts it
in another position. `=>` maps each item through the next step, lazily, and
`$into` collects:

```gene runnable
[(2 -> + 3 -> * 4)
 (10 -> / 100 _)
 ([1 2 3] => * 2 -> $into [])]
# [20 10 [2 4 6]]
```

A pipeline reads left to right in the order the work happens:

```gene runnable
([1 2 3 4 5]
  -> $filter (fn [n] (> n 1))
  => (fn [n] (* n n))
  -> $take 3
  -> $into [])
# [4 9 16]
```

> **Watch out:** `=>` is lazy even at the end of a pipeline. `([1 2 3] => * 2)`
> is a Stream, and nothing has run until something consumes it, such as
> `$into` or `$each`.

### Pipeline functions

Start a pipeline with `->` or `=>` to make a function that takes one input.
Calling it runs the pipeline with that input, just like writing an anonymous
function around the pipeline. Stage arguments are evaluated on each call.
The `_` slot and lazy `=>` stages work the same way.

```gene runnable
(let reverse_and_double (-> $reverse => * 2 -> $into []))
(let double_each (=> * 2))
[(reverse_and_double [1 2 3]) ((double_each [4 5]) -> $into [])]
# [[6 4 2] [8 10]]
```

The web profile needs an expected function type, just as it does for an
unannotated anonymous function. A binding such as
`(let increment : (Callable [Int] Int) (-> + 1))` supplies that type.
