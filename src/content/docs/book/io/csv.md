# CSV

`$csv/parse_rows` reads CSV text. Fields stay strings, and `^^headers` turns
each row into a property map keyed by the header row:

```gene runnable
(import $csv/[encode_row parse_rows])
[(parse_rows "name,count\nAda,3\n" ^^headers)
 ($binary/to_str (encode_row ["a,b" "two"]))]
# [[{^name "Ada" ^count "3"}] "\"a,b\",two\r\n"]
```

A malformed row raises a `CsvError` that gives its offset, record, and field.
