# Enums

`enum` declares a type with a fixed set of variants. A plain variant is a
value, and a variant with types in parentheses carries a payload:

```gene runnable
(enum Color red green blue)
(enum Shape (circle Int) (rect Int Int))
(fn area [s : Shape] : Int
  (match s
    when (Shape/circle r) (* 3 r r)
    when (Shape/rect w h) (* w h)
    else 0))
[Color/red (Color/green .ordinal) (Color .names) (area (Shape/rect 2 3))]
# [Color/red 1 [red green blue] 6]
```
