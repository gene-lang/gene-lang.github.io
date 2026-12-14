# Numbers

An Int has arbitrary precision, and a number with a decimal point or an
exponent is an F64. On Ints, `/` truncates toward zero, and `//` is the
remainder, which takes the sign of the dividend:

```gene runnable
[(/ 7 2) (// 7 2) (/ -7 2) (// -7 2) (/ 7.0 2) 1e3]
# [3 1 -3 -1 3.5 1000.0]
```

> **Watch out:** `//` is the remainder, not floor division as in Python.
> `(// -7 3)` is `-1`. For a result that is never negative when the divisor
> is positive, adjust it:

```gene runnable
(fn wrap [a : Int b : Int] : Int
  (let r (// a b))
  (if (< r 0) (+ r b) else r))
(wrap -7 3)
# 2
```

Ints do not overflow:

```gene runnable
(* 99999999999 99999999999 99999999999)
# 999999999970000000000299999999999
```

- When one operand is an F64, the other is converted, so `(+ 1 2.5)` is
  `3.5`. The web profile requires both operands to have the same type.
- `($to_float 2)` is `2.0`, and `($to_int 3.7)` truncates to `3`.
- Dividing by zero, Int or F64, raises `division by zero`.
