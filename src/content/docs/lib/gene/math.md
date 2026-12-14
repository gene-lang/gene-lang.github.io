# math — Numeric functions: trigonometry, roots, rounding, min/max, and clamping. Angles are in radians, arguments must be numbers, and a function that works on whole numbers (abs, ceil, floor, max, min, round, sign) keeps an Int for an Int.

Numeric functions: trigonometry, roots, rounding, min/max, and clamping. Angles are in radians, arguments must be numbers, and a function that works on whole numbers (abs, ceil, floor, max, min, round, sign) keeps an Int for an Int.

Built in as `$math/…`.

## Functions

- [$math/abs](/docs/lib/gene/math/abs) — Returns the absolute value of n: an Int for an Int, a Float for a Float. (303 B)
- [$math/acos](/docs/lib/gene/math/acos) — Returns the arc cosine of x in radians, as a Float. (293 B)
- [$math/asin](/docs/lib/gene/math/asin) — Returns the arc sine of x in radians, as a Float. (291 B)
- [$math/atan](/docs/lib/gene/math/atan) — Returns the arc tangent of x in radians, as a Float. (262 B)
- [$math/atan2](/docs/lib/gene/math/atan2) — Returns the angle in radians, as a Float, of the point (x, y) from the positive x axis. (345 B)
- [$math/ceil](/docs/lib/gene/math/ceil) — Returns the smallest whole number not below n, as a Float. (319 B)
- [$math/clamp](/docs/lib/gene/math/clamp) — Returns n limited to the range low to high: low when n is below it, high when n is above it… (439 B)
- [$math/cos](/docs/lib/gene/math/cos) — Returns the cosine of x, given in radians, as a Float. (246 B)
- [$math/exp](/docs/lib/gene/math/exp) — Returns e raised to the power x, as a Float. (236 B)
- [$math/floor](/docs/lib/gene/math/floor) — Returns the largest whole number not above n, as a Float. (322 B)
- [$math/hypot](/docs/lib/gene/math/hypot) — Returns the square root of x squared plus y squared, as a Float: the length of the hypotenuse. (298 B)
- [$math/log](/docs/lib/gene/math/log) — Returns the natural logarithm of x, as a Float. (292 B)
- [$math/log10](/docs/lib/gene/math/log10) — Returns the base-10 logarithm of x, as a Float. (301 B)
- [$math/log2](/docs/lib/gene/math/log2) — Returns the base-2 logarithm of x, as a Float. (294 B)
- [$math/max](/docs/lib/gene/math/max) — Returns the larger of two numbers, unchanged: an Int when that argument is an Int. (405 B)
- [$math/min](/docs/lib/gene/math/min) — Returns the smaller of two numbers, unchanged: an Int when that argument is an Int. (406 B)
- [$math/mod](/docs/lib/gene/math/mod) — Returns the floor modulo of a by b: the remainder after rounding the quotient down, so the… (506 B)
- [$math/pow](/docs/lib/gene/math/pow) — Returns base raised to exponent, as a Float. (355 B)
- [$math/round](/docs/lib/gene/math/round) — Returns n rounded to the nearest whole number, as a Float, with halves rounded away from zero. (360 B)
- [$math/sign](/docs/lib/gene/math/sign) — Returns the sign of n: -1, 0 or 1, as an Int for an Int and as a Float for a Float. (311 B)
- [$math/sin](/docs/lib/gene/math/sin) — Returns the sine of x, given in radians, as a Float. (245 B)
- [$math/sqrt](/docs/lib/gene/math/sqrt) — Returns the square root of x, as a Float. (288 B)
- [$math/tan](/docs/lib/gene/math/tan) — Returns the tangent of x, given in radians, as a Float. (248 B)
- [$math/trunc](/docs/lib/gene/math/trunc) (38 B)
