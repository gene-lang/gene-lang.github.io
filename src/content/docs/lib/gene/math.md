# math — Numeric functions: trigonometry, roots, rounding, min/max, and clamping. Angles are in radians, arguments must be numbers, and a function that works on whole numbers (abs, ceil, floor, max, min, round, sign) keeps an Int for an Int.

Numeric functions: trigonometry, roots, rounding, min/max, and clamping. Angles are in radians, arguments must be numbers, and a function that works on whole numbers (abs, ceil, floor, max, min, round, sign) keeps an Int for an Int.

Built in as `$math/…`.

## Functions

- [$math/abs](/docs/lib/gene/math/abs) — Returns the absolute value of n: an Int for an Int, a Float for a Float.
- [$math/acos](/docs/lib/gene/math/acos) — Returns the arc cosine of x in radians, as a Float.
- [$math/asin](/docs/lib/gene/math/asin) — Returns the arc sine of x in radians, as a Float.
- [$math/atan](/docs/lib/gene/math/atan) — Returns the arc tangent of x in radians, as a Float.
- [$math/atan2](/docs/lib/gene/math/atan2) — Returns the angle in radians, as a Float, of the point (x, y) from the positive x axis.
- [$math/ceil](/docs/lib/gene/math/ceil) — Returns the smallest whole number not below n, as a Float.
- [$math/clamp](/docs/lib/gene/math/clamp) — Returns n limited to the range low to high: low when n is below it, high when n is above it…
- [$math/cos](/docs/lib/gene/math/cos) — Returns the cosine of x, given in radians, as a Float.
- [$math/exp](/docs/lib/gene/math/exp) — Returns e raised to the power x, as a Float.
- [$math/floor](/docs/lib/gene/math/floor) — Returns the largest whole number not above n, as a Float.
- [$math/hypot](/docs/lib/gene/math/hypot) — Returns the square root of x squared plus y squared, as a Float: the length of the hypotenuse.
- [$math/log](/docs/lib/gene/math/log) — Returns the natural logarithm of x, as a Float.
- [$math/log10](/docs/lib/gene/math/log10) — Returns the base-10 logarithm of x, as a Float.
- [$math/log2](/docs/lib/gene/math/log2) — Returns the base-2 logarithm of x, as a Float.
- [$math/max](/docs/lib/gene/math/max) — Returns the larger of two numbers, unchanged: an Int when that argument is an Int.
- [$math/min](/docs/lib/gene/math/min) — Returns the smaller of two numbers, unchanged: an Int when that argument is an Int.
- [$math/mod](/docs/lib/gene/math/mod) — Returns the floor modulo of a by b: the remainder after rounding the quotient down, so the…
- [$math/pow](/docs/lib/gene/math/pow) — Returns base raised to exponent, as a Float.
- [$math/round](/docs/lib/gene/math/round) — Returns n rounded to the nearest whole number, as a Float, with halves rounded away from zero.
- [$math/sign](/docs/lib/gene/math/sign) — Returns the sign of n: -1, 0 or 1, as an Int for an Int and as a Float for a Float.
- [$math/sin](/docs/lib/gene/math/sin) — Returns the sine of x, given in radians, as a Float.
- [$math/sqrt](/docs/lib/gene/math/sqrt) — Returns the square root of x, as a Float.
- [$math/tan](/docs/lib/gene/math/tan) — Returns the tangent of x, given in radians, as a Float.
- [$math/trunc](/docs/lib/gene/math/trunc)
