# Other literals

The reader also gives bytes, regular expressions, dates, times, and date-times
their own literal forms:

```gene runnable
[#B16#4869 #"[a-z]+"i 2026-07-04 09:30:15.123456
 2026-07-04T09:30:15-04:00[America/New_York]]
# [#B16#4869 #"[a-z]+"i 2026-07-04 09:30:15.123456 2026-07-04T09:30:15-04:00[America/New_York]]
```

A regex carries its flags after the closing quote (`i` is case-insensitive);
`.match` returns a Match (its `text`, `groups`, `start`, and `end`) or `nil`.
A date-time may name an IANA zone in brackets. The `$regex` namespace holds
`find_all`, `match`, `replace`, `replace_all`, and `split`.
