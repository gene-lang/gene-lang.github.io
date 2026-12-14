# Rest arguments and spread

A parameter ending in `...` collects the remaining positional arguments as a
List. At a call, `values...` spreads a List into positional arguments:

```gene runnable
(fn total [values... : Int] : Int
  (var result 0)
  (for n in values (set result (+ result n)))
  result)
(let more [3 4])
[(total 1 2) (total more...)]
# [3 7]
```

A named rest parameter, `^attrs...`, collects the named arguments that match
no other named parameter, as a property map. Spreading a map at a call
passes its entries as named arguments:

```gene runnable
(fn tag [^attrs... body...] [attrs body])
(let defaults {^class "card"})
[(tag ^id "main" "hello") (tag defaults...)]
# [[{^id "main"} ["hello"]] [{^class "card"} []]]
```

A later named value replaces an earlier one with the same name, including one
from a spread. A function without a named rest rejects named arguments it
does not declare.
